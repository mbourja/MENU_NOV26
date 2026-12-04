// Live clouds (WebGL) — geïnspireerd op de CodePen "live clouds".
// Twee standen:
//   mode="band" → alleen een strook onderaan de achtergrond
//   mode="full" → de hele achtergrond vult zich met langsdrijvende wolken
// Alles gebeurt procedureel in één fragment-shader (fbm + domain warp),
// dus geen textures of three.js nodig.

import { useEffect, useRef, useState } from 'react'
import { makeFrameGate } from '../lib/perf.js'

const VERT_SRC = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uSpeed;
uniform float uDensity;
uniform float uBand;    // 1 = alleen onderstrook, 0 = volle achtergrond
uniform vec3  uTint;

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
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = p * 2.02 + vec2(1.7, 9.2);
    a *= 0.52;
  }
  return v;
}

// één wolklaag: bolvormige bellen met een zachte onderkant
float cloudLayer(vec2 uv, float scale, float speed, float seed) {
  vec2 q = uv * scale + vec2(uTime * speed + seed, seed * 0.37);
  float warp = fbm(q * 0.55 + vec2(0.0, uTime * 0.03));
  float n = fbm(q + (warp - 0.5) * 1.15);
  // boller maken: het bovenste deel van de ruis versterken
  float puffs = pow(smoothstep(0.38, 0.86, n), 1.5);
  return puffs;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  // drie lagen, elk iets groter en sneller → dieptegevoel
  float c1 = cloudLayer(p * vec2(1.0, 1.55), 2.4, 0.026, 3.1);
  float c2 = cloudLayer(p * vec2(1.0, 1.55), 4.1, 0.045, 17.7);
  float c3 = cloudLayer(p * vec2(1.0, 1.55), 7.3, 0.072, 41.3);

  float clouds = c1 * 0.55 + c2 * 0.32 + c3 * 0.20;

  // onderaan dichter, bovenaan uitdunnen (of alles bij mode=full)
  float vert = mix(smoothstep(1.02, 0.18, uv.y), smoothstep(1.02, 0.30, uv.y), uBand);
  clouds *= vert;

  // band-stand: alleen de onderste ~45% zichtbaar, met zachte fade
  float bandMask = uBand > 0.5
    ? smoothstep(0.58, 0.06, uv.y) * smoothstep(0.0, 0.22, uv.y)
    : 1.0;
  clouds *= bandMask;

  float a = clamp(clouds * uDensity, 0.0, 1.0) * 0.9;

  // kleur: donkere voet, lichte toppen — getint met de gekozen kleur
  vec3 dark  = uTint * 0.20;
  vec3 light = uTint * 1.0 + vec3(0.10);
  vec3 col = mix(dark, light, pow(clamp(clouds, 0.0, 1.0), 1.35));

  // fijne korrel tegen banding
  col += (hash(gl_FragCoord.xy) - 0.5) * 0.012;

  gl_FragColor = vec4(col, a);
}
`

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[clouds] shader:', gl.getShaderInfoLog(sh))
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

const hexToRgb = (hex) => {
  const h = String(hex || '#8fe07a').replace('#', '')
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const v = parseInt(n.slice(0, 6) || '8fe07a', 16)
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255]
}

export default function Clouds({
  mode = 'band',
  speed = 1,
  density = 1,
  tint = '#8fe07a',
  calm = false,
  perf,
}) {
  const canvasRef = useRef(null)
  const [epoch, setEpoch] = useState(0)
  const retried = useRef(0)
  const target = useRef({ speed, density, tint, calm, mode, perf })
  target.current = { speed, density, tint, calm, mode, perf }

  useEffect(() => {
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
      console.warn('[clouds] link:', gl.getProgramInfoLog(prog))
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
    const uSpeed = gl.getUniformLocation(prog, 'uSpeed')
    const uDensity = gl.getUniformLocation(prog, 'uDensity')
    const uBand = gl.getUniformLocation(prog, 'uBand')
    const uTint = gl.getUniformLocation(prog, 'uTint')

    const resize = () => {
      const p = target.current.perf || {}
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (p.smokeDpr ?? 0.68)
      const maxW = p.bgMaxW ?? 1600
      let w = window.innerWidth * dpr
      let h = window.innerHeight * dpr
      if (w > maxW) {
        h *= maxW / w
        w = maxW
      }
      canvas.width = Math.max(2, Math.round(w))
      canvas.height = Math.max(2, Math.round(h))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || calm
    const start = performance.now()
    let curSpeed = target.current.speed
    let curDensity = target.current.density
    let raf = 0
    // wolken zijn een zachte sfeerlaag: het frame-budget van de preset
    // scheelt GPU-tijd zonder dat de langzame beweging zichtbaar verandert
    const gate = makeFrameGate((target.current.perf || {}).maxFps ?? 45)

    const draw = (now) => {
      curSpeed += (target.current.speed - curSpeed) * 0.05
      curDensity += (target.current.density - curDensity) * 0.05
      const [r, g, b] = hexToRgb(target.current.tint)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduced ? 30 : (now - start) / 1000)
      gl.uniform1f(uSpeed, Math.max(0, curSpeed))
      gl.uniform1f(uDensity, Math.max(0, curDensity))
      gl.uniform1f(uBand, target.current.mode === 'band' ? 1 : 0)
      gl.uniform3f(uTint, r, g, b)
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

    const onResize = () => {
      resize()
      if (reduced) draw(performance.now())
    }
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (!reduced && !raf) {
        raf = requestAnimationFrame(frame)
      }
    }
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      if (!gl.isContextLost()) {
        gl.deleteBuffer(buf)
        gl.deleteShader(vs)
        gl.deleteShader(fs)
        gl.deleteProgram(prog)
      }
    }
  }, [epoch])

  return (
    <canvas
      key={epoch}
      ref={canvasRef}
      className={`clouds-canvas ${mode === 'band' ? 'band' : 'full'}`}
      aria-hidden="true"
    />
  )
}
