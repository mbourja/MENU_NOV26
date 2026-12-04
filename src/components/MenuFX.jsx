import { useEffect, useRef, useState } from 'react'
import { makeFrameGate } from '../lib/perf.js'

// ============================================================
// WebGL-kaartlaag — "tinted glass" à la liquidGL: elke sectie krijgt een
// afgeronde, donker getinte glasplaat met een gladde bevel-rand en een
// diagonale specular-lichtband die zachtjes over het glas trekt, plus het
// neon-frame dat ademt en langs de rand fonkelt.
//
// De DOM blijft de baas over tekst en layout; deze laag tekent
// alleen de platen + het licht, op basis van de échte posities
// van de .sec-elementen. Zo blijft alle tekst scherp, selecteer-
// en voorleesbaar. Geen WebGL? Dan verdwijnt de laag en blijft
// de gewone CSS-kaart staan.
// ============================================================

const VERT_SRC = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uGlow;    // kaartgloed (instellingen)
uniform float uCount;   // aantal actieve kaart-rects
uniform vec4  uRects[8]; // x, y (linksonder, px), breedte, hoogte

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
    p *= 2.03;
    a *= 0.52;
  }
  return v;
}

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 d = abs(p) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec3 acc = vec3(0.0);   // premultiplied
  float accA = 0.0;

  for (int i = 0; i < 8; i++) {
    if (float(i) >= uCount) break;

    vec4 r = uRects[i];
    vec2 hb = r.zw * 0.5;
    vec2 p = frag - (r.xy + hb);
    float d = sdRoundBox(p, hb, 20.0);

    // region glas vs buitenwereld
    float inside = smoothstep(0.9, -0.9, d);

    // paneel-lokale coördinaten -1..1
    vec2 lp = p / max(hb, vec2(1.0));
    float vgrad = clamp(lp.y * 0.5 + 0.5, 0.0, 1.0);

    // sprankle (fbm) en ademhaling van het licht
    float shimmer = 0.55 + 0.45 * fbm(frag * 0.011 + vec2(uTime * 0.12, -uTime * 0.09));
    float breathe = 0.84 + 0.16 * sin(uTime * 0.9 + float(i) * 1.7);
    float lightK = shimmer * breathe * uGlow;

    // ===== getint glas (tint met alfasterkte, à la liquidGL) =====
    // donkergroene dye: boven koeler/lichter, onder dieper, met een
    // zachte fbm-textuur zodat de rook er achter zacht doorkristalt
    vec3 tint = mix(vec3(0.032, 0.078, 0.040), vec3(0.006, 0.019, 0.011), vgrad);
    tint *= 0.92 + 0.16 * (shimmer - 0.5);
    float tintA = inside * (0.30 + 0.14 * (1.0 - vgrad));

    // ===== bevel: gladde glasrand die naar binnen uitgleidt =====
    float bw = 0.17 * min(hb.x, hb.y) * 2.0;
    float edge = smoothstep(-bw, 0.0, d) * inside;

    // ===== specular: diagonale lichtband + toplicht + hoek-bloom =====
    float bandPos = 0.55 + 0.85 * sin(uTime * 0.14 + float(i) * 2.3);
    float band = 1.0 - smoothstep(0.0, 0.42, abs(dot(lp, vec2(0.844, 0.545)) - bandPos));
    float spec = band * band * (0.55 - 0.18 * vgrad);
    spec += smoothstep(0.45, 1.0, vgrad) * 0.14;
    vec2 cq = lp - vec2(-0.66, 0.62);
    spec += exp(-dot(cq, cq) * 5.0) * 0.28;

    // ===== neon rand + zachte halo rond de kaart =====
    // heel subtiele rand: eerder een fijne contour dan een dikke groene
    // neon-gloed rond elke kaart (dat gaf boxen een "dubbele" rand)
    float line = smoothstep(1.8, 0.0, abs(d + 0.6));
    float halo = smoothstep(22.0, 0.0, max(d, 0.0));
    float glow = (line * 0.16 + halo * halo * 0.05) * shimmer * breathe * uGlow;
    vec3 neon = vec3(0.62, 0.94, 0.50);

    // over-compositie: 1) glas-tint, 2) glans + bevel, 3) neon
    float aT = clamp(tintA, 0.0, 0.72);
    vec3 cB = vec3(0.97, 1.0, 0.94) * (spec * 0.9)
            + vec3(0.45, 0.95, 0.42) * (edge * 0.10);
    float aB = clamp(inside * (spec * 0.9 + edge * 0.10), 0.0, 0.6);

    float a1 = aB + aT * (1.0 - aB);
    vec3 c1 = (cB * aB + tint * aT * (1.0 - aB)) / max(a1, 1e-4);

    float aGlow = clamp(glow, 0.0, 1.0);
    float a = aGlow + a1 * (1.0 - aGlow);
    vec3 c = (neon * aGlow + c1 * a1 * (1.0 - aGlow)) / max(a, 1e-4);

    acc = c * a + acc * (1.0 - a);
    accA = a + accA * (1.0 - a);
  }

  gl_FragColor = vec4(acc / max(accA, 1e-4), accA);
}
`

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  if (!sh) return { sh: null, log: 'createShader gaf null' }
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    return { sh: null, log: gl.getShaderInfoLog(sh) || `glError ${gl.getError()}` }
  }
  return { sh, log: '' }
}

function makeContext(canvas) {
  const tries = [
    ['webgl', { antialias: false, alpha: true, premultipliedAlpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }],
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

export default function MenuFX({ glow = 1, calm = false, perf }) {
  const [epoch, setEpoch] = useState(0)
  const canvasRef = useRef(null)
  const retried = useRef(0)
  const target = useRef({ glow, calm, perf })
  target.current = { glow, calm, perf }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = makeContext(canvas)
    if (!gl) {
      if (retried.current < 4) {
        retried.current += 1
        setEpoch((e) => e + 1)
      } else {
        console.warn('[fx] geen WebGL — kaartlaag overgeslagen')
      }
      return undefined
    }
    retried.current = 0

    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs.sh || !fs.sh) {
      console.error('[fx] shader-feil:', fs.log || vs.log)
      canvas.style.display = 'none'
      return undefined
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, vs.sh)
    gl.attachShader(prog, fs.sh)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[fx] link:', gl.getProgramInfoLog(prog))
      canvas.style.display = 'none'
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
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uGlow = gl.getUniformLocation(prog, 'uGlow')
    const uCount = gl.getUniformLocation(prog, 'uCount')
    const uRects = gl.getUniformLocation(prog, 'uRects[0]')

    const MAX = 8
    const rects = new Float32Array(MAX * 4)
    let count = 0
    let dpr = 1

    const resize = () => {
      const p = target.current.perf || {}
      dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (p.smokeDpr ?? 0.68)
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr))
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      collect()
    }

    // posities van de kaarten opnieuw inlezen (layout kan wijzigen)
    function collect() {
      const nodes = document.querySelectorAll('.board .sec')
      count = Math.min(nodes.length, MAX)
      const ih = window.innerHeight
      for (let i = 0; i < count; i++) {
        const b = nodes[i].getBoundingClientRect()
        rects[i * 4 + 0] = b.left * dpr
        rects[i * 4 + 1] = (ih - b.bottom) * dpr
        rects[i * 4 + 2] = Math.max(0, b.width * dpr)
        rects[i * 4 + 3] = Math.max(0, b.height * dpr)
      }
    }

    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || target.current.calm
    const start = performance.now()
    const gate = makeFrameGate((target.current.perf || {}).maxFps ?? 45)
    let curGlow = target.current.glow
    let raf = 0

    const draw = (now) => {
      curGlow += (target.current.glow - curGlow) * 0.08
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduced ? 4 : (now - start) / 1000)
      gl.uniform1f(uGlow, curGlow)
      gl.uniform1f(uCount, count)
      gl.uniform4fv(uRects, rects)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const frame = (now) => {
      if (gate(now)) draw(now)
      raf = requestAnimationFrame(frame)
    }

    resize()
    const poll = setInterval(collect, 300)

    const staticMode = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || target.current.calm
    if (staticMode()) {
      draw(start)
    } else {
      raf = requestAnimationFrame(frame)
    }

    const onContextLost = (e) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onContextRestored = () => setEpoch((e) => e + 1)
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)
    window.addEventListener('resize', resize)
    document.addEventListener('scroll', collect, true)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(poll)
      window.removeEventListener('resize', resize)
      document.removeEventListener('scroll', collect, true)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      if (!gl.isContextLost()) {
        gl.deleteBuffer(buf)
        gl.deleteShader(vs.sh)
        gl.deleteShader(fs.sh)
        gl.deleteProgram(prog)
      }
    }
  }, [epoch])

  // calm wisselt tijdens gebruik: herstart de lus (statisch ↔ animatie),
  // maar niet bij de eerste render — anders bouwen we de context dubbel op
  const firstRun = useRef(true)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    setEpoch((e) => e + 1)
  }, [calm])

  return <canvas key={epoch} ref={canvasRef} className="fx-canvas" aria-hidden="true" />
}
