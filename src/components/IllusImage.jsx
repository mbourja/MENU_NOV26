// Illustratie-slot voor eigen afbeeldingen. Bestandsnaam staat in menu.json
// (illustrations.weed / illustrations.drinks) of is te zetten via de Menu Maker.
//
//  1) IllusImage zet de afbeelding altijd op de frame-rand van de kaart
//     (--illus-drop wordt gemeten t.o.v. het board).
//  2) JointSmokeOverlay tekent de rook in een FIXED canvas boven de hele app.
//     Dat is bewust: het board maakt door de card-fade-animatie een eigen
//     stacking-context, waardoor rook binnen het board nooit vóór de
//     PRE-ROLLED-kolom kan liggen. Boven de app werkt het altijd.

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { makeFrameGate } from '../lib/perf.js'

const VERT_SRC = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform vec2  uOrigin;   // brandtip in genormaliseerde coördinaten (0..1, y vanaf onder)
uniform float uTime;
uniform float uInt;      // intensiteit uit de instellingen

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i), b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0)), d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = p * 2.07 + vec2(1.3, 7.1);
    a *= 0.52;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;

  float h  = uv.y - uOrigin.y;              // hoogte boven de tip
  float dx = (uv.x - uOrigin.x) * aspect;   // horizontaal, in schermhoogte-eenheden

  // buiten de pluim niets tekenen
  if (h < -0.01 || h > 0.62) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // de pluim stijgt ~40% van de schermhoogte en krult naar LINKS (de kaart in),
  // zodat hij over de PRE-ROLLED-regels drijft in plaats van de schermrand in
  float rise = clamp(h / 0.40, 0.0, 1.0);
  float sway = sin(rise * 5.5 + uTime * 0.55) * 0.030 * rise;
  float cx   = -0.22 * rise * rise + sway;
  float w    = 0.011 + 0.082 * rise;

  float core = exp(-pow((dx - cx) / w, 2.0) * 2.1);

  // turbulentie schuift mee omhoog met de rook
  vec2 nq = vec2((dx - cx) * 24.0, h * 13.0 - uTime * 0.85);
  float turb = fbm(nq + vec2(0.0, fbm(nq * 0.5 + uTime * 0.30) * 1.35));

  float smoke = core * smoothstep(0.28, 0.70, turb);
  smoke *= smoothstep(0.60, 0.10, h);      // lost bovenaan op
  smoke *= smoothstep(-0.005, 0.05, h);    // niets onder de tip
  smoke *= 0.60 + 0.40 * smoothstep(0.0, 0.22, h);

  // dunne nevenpluim voor een natuurlijker silhouet
  float wisp = exp(-pow((dx - cx * 0.45) / (w * 0.45), 2.0))
             * smoothstep(0.52, 0.92, turb) * 0.30;
  smoke += wisp * smoothstep(0.5, 0.06, h);

  float a = clamp(smoke * 1.30 * uInt, 0.0, 1.0) * 0.82;

  // onderaan iets koeler/groener, bovenaan bijna wit — rook die oplicht
  vec3 col = mix(vec3(0.70, 0.92, 0.72), vec3(1.0), smoothstep(0.0, 0.30, h));

  gl_FragColor = vec4(col, a);
}
`

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[rook] shader:', gl.getShaderInfoLog(sh))
    return null
  }
  return sh
}

function makeContext(canvas) {
  const tries = [
    ['webgl', { antialias: false, alpha: true, premultipliedAlpha: false, depth: false, stencil: false }],
    ['webgl', { alpha: true }],
    ['experimental-webgl', { alpha: true }],
  ]
  for (const [kind, opts] of tries) {
    let gl = null
    try {
      gl = canvas.getContext(kind, opts)
    } catch {}
    if (gl && !gl.isContextLost()) return gl
  }
  return null
}

// De tip van de joint staat op 63% breed / 47,5% hoog (vanaf de onderkant)
// in de bronafbeelding — daar kwam de rookmarkering vandaan.
const TIP_X = 0.63
const TIP_Y = 0.475

// ---------- rook boven de hele app ----------
export function JointSmokeOverlay({ active = true, intensity = 1, calm = false, perf }) {
  const canvasRef = useRef(null)
  const [epoch, setEpoch] = useState(0)
  const retried = useRef(0)
  const target = useRef({ intensity, calm, perf })
  target.current = { intensity, calm, perf }

  useEffect(() => {
    if (!active) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = makeContext(canvas)
    if (!gl) {
      if (retried.current < 3) {
        retried.current += 1
        setEpoch((e) => e + 1)
      }
      return undefined
    }
    retried.current = 0

    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return undefined

    const prog = gl.createProgram()
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('[rook] link:', gl.getProgramInfoLog(prog))
      return undefined
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uOrigin = gl.getUniformLocation(prog, 'uOrigin')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uInt = gl.getUniformLocation(prog, 'uInt')

    const resize = () => {
      const p = target.current.perf || {}
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (p.smokeDpr ?? 0.68)
      const w = Math.max(2, Math.round(window.innerWidth * dpr))
      const h = Math.max(2, Math.round(window.innerHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }
    resize()

    // De brandtip en de rook-schaal worden CACHED gemeten. Elke frame een
    // getBoundingClientRect() + getComputedStyle() doen forceert een synchrone
    // layout/style-berekening — de duurste CPU-kost van deze laag — terwijl
    // afbeelding en schaal zelden veranderen. Meten gebeurt nu alleen bij
    // resize, scroll, zichtbaar worden en af en toe (nieuwe kaart/afbeelding).
    let originX = TIP_X
    let originY = TIP_Y
    let hasIllus = false
    let scale = 1
    const measure = () => {
      const img = document.querySelector('.illus img')
      hasIllus = false
      if (img) {
        const r = img.getBoundingClientRect()
        if (r.width > 1 && r.height > 1) {
          const tipX = r.left + TIP_X * r.width
          const tipY = r.bottom - TIP_Y * r.height
          originX = tipX / window.innerWidth
          originY = 1 - tipY / window.innerHeight
          hasIllus = true
        }
      }
      const cssVar = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue('--joint-smoke') || '1',
      )
      scale = Number.isFinite(cssVar) ? cssVar : 1
    }
    measure()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || calm
    const start = performance.now()
    const gate = makeFrameGate((target.current.perf || {}).maxFps ?? 45)
    let raf = 0

    const draw = (now) => {
      resize()
      if (hasIllus) gl.uniform2f(uOrigin, originX, originY)

      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduced ? 8 : (now - start) / 1000)
      gl.uniform1f(uInt, Math.max(0, (hasIllus ? 1 : 0) * scale * target.current.intensity))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const frame = (now) => {
      if (gate(now)) draw(now)
      raf = requestAnimationFrame(frame)
    }
    if (reduced) draw(start)
    else raf = requestAnimationFrame(frame)

    const onLost = (e) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onRestored = () => setEpoch((e) => e + 1)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else {
        measure()
        if (!reduced && !raf) raf = requestAnimationFrame(frame)
      }
    }
    const onResize = () => {
      resize()
      measure()
      if (reduced) draw(performance.now())
    }
    const measurePoll = setInterval(measure, 300)
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', onResize)
    document.addEventListener('scroll', measure, true)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(measurePoll)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('scroll', measure, true)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      if (!gl.isContextLost()) {
        gl.deleteBuffer(buf)
        gl.deleteShader(vs)
        gl.deleteShader(fs)
        gl.deleteProgram(prog)
      }
    }
  }, [epoch, active])

  if (!active) return null
  return <canvas key={epoch} ref={canvasRef} className="jsm-canvas" aria-hidden="true" />
}

// ---------- het illustratie-slot ----------
export default function IllusImage({ src }) {
  const [state, setState] = useState(src ? 'loading' : 'off')
  const imgRef = useRef(null)
  const boxRef = useRef(null)

  useEffect(() => {
    setState(src ? 'loading' : 'off')
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0) setState('ok')
  }, [src])

  // de box zó ver laten zakken dat de afbeelding exact op de frame-rand staat
  // (het afgeronde .app-frame is de visuele schermrand; onder de 40 px-marge
  //  buiten het frame hoort het beeld niet te komen)
  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return undefined
    const board = el.closest('.board') || el.parentElement
    if (!board) return undefined

    const measure = () => {
      const r = board.getBoundingClientRect()
      // de onderkant van het frame; zonder frame (.app) valt dit terug op het venster
      const app = el.closest('.app')
      const edge = app ? app.getBoundingClientRect().bottom : window.innerHeight
      // ceil: bij een gebroken pixelwaarde liever 1px te ver dan een kier laten
      const drop = Math.max(0, Math.ceil(edge - r.bottom - 2))
      el.style.setProperty('--illus-drop', `${drop}px`)
    }
    measure()
    const ro = new ResizeObserver(measure)
    try {
      ro.observe(board)
      ro.observe(document.documentElement)
    } catch {}
    window.addEventListener('resize', measure)
    const t = setTimeout(measure, 120)
    return () => {
      clearTimeout(t)
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [src, state])

  if (!src || state === 'error') return null

  return (
    <div ref={boxRef} className={`illus ${state === 'ok' ? 'on' : ''}`} aria-hidden="true">
      <div className="iwrap">
        <img
          ref={imgRef}
          src={src}
          alt=""
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
        />
        {/* gloeiende brandtip, precies op de rookbron */}
        <span className="jtip" />
      </div>
    </div>
  )
}
