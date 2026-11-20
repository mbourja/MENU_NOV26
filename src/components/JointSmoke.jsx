import { useEffect, useRef, useState } from 'react'

// ============================================================
// Realistische joint-rook — WebGL fragment-shader.
//
// In plaats van een paar blurry cirkels (de oude CSS-pluimen)
// simuleert deze laag een echte rookpluim: een trechter die met
// de hoogte breder wordt, wervelingen (dubbele fbm-domain-warp),
// dwarrelende turbulentie, koel-grijze slierten die bovenaan
// oplossen en een warm gloeiende brandtip met onrustig vlammetje.
//
// De pluim hangt aan de afbeelding (IllusImage) en wordt op de
// tip van de joint geëmitteerd. Geen WebGL? Dan blijft de oude
// CSS-pluim als vangnet zichtbaar.
// ============================================================

const VERT_SRC = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uIntensity; // rookdichtheid (instellingen)
uniform vec2  uEmit;      // emissiepunt in canvas-uv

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
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 q = vec2((uv.x - uEmit.x) * aspect, uv.y - uEmit.y);

  float y = max(q.y, 0.0);
  float t = uTime;

  // trechter: de pluim spreidt zich met de hoogte
  float spread = 0.020 + y * 0.42;

  // dwarrelen: de hele pluim buigt langzaam mee met de luchtstroom
  float wander = (fbm(vec2(y * 6.0 - t * 0.45, 2.3)) - 0.5) * 0.55 * y;
  float x = (q.x - wander) / spread;

  // wervelingen: domain-warp in twee lagen, langzaam omhoog stromend
  vec2 sc = vec2(x * 1.35 + 0.35, y * 3.4 - t * 0.85);
  vec2 w = vec2(fbm(sc + vec2(0.0, -t * 0.22)), fbm(sc + vec2(5.2, 1.3)));
  float n = fbm(sc + w * 1.9 - vec2(t * 0.12, 0.0));
  float n2 = fbm(sc * 2.2 + vec2(7.7, -t * 0.42));

  float body = smoothstep(0.40, 0.70, n * 0.68 + n2 * 0.32);
  float side = smoothstep(1.25, 0.20, abs(x));
  float root = smoothstep(0.0, 0.025, y);
  float head = smoothstep(0.62, 0.18, y);
  float dens = body * side * root * head;

  // losse slierten die bovenaan oplossen
  float wisp = smoothstep(0.58, 0.86, n2) * smoothstep(0.50, 0.08, y) * 0.40;

  float a = clamp((dens * 1.15 + wisp) * uIntensity, 0.0, 1.0) * 0.66;

  // kleur: warm bij de tip, koel-grijs hogerop; dichtere kern iets lichter
  vec3 smokeCol = mix(vec3(0.82, 0.88, 0.80), vec3(0.62, 0.74, 0.60), smoothstep(0.0, 0.5, y));
  smokeCol *= 0.55 + 0.45 * smoothstep(0.20, 0.85, n);
  vec3 warm = vec3(1.0, 0.78, 0.46);
  vec3 col = mix(warm, smokeCol, smoothstep(0.0, 0.10, y));

  // gloeiende brandtip met onrustig vlammetje
  float ed = length(vec2(q.x, q.y * 0.85));
  float flick = 0.72 + 0.16 * sin(t * 11.0) + 0.12 * sin(t * 4.3 + 1.7);
  float glow = exp(-ed * 26.0) * flick + exp(-ed * 7.0) * 0.10 * flick;

  float outA = clamp(a + glow, 0.0, 1.0);
  vec3 outC = col * a * (1.0 - clamp(glow, 0.0, 1.0)) + vec3(1.0, 0.58, 0.22) * glow;
  gl_FragColor = vec4(outC / max(outA, 1e-4), outA);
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

// emissiepunt: het midden van de brandtip, in uv van het rookcanvas.
// Het canvas loopt van -20%..120% van de afbeeldingsbreedte en 10%..110%
// van de hoogte. De oude tip-box zat op ~19,8% breed / ~54,5% hoog (vanaf
// de onderkant van de afbeelding) → uv (0.2846, 0.445).
const EMIT = [0.2846, 0.445]

export default function JointSmoke({ intensity = 1, calm = false }) {
  const [epoch, setEpoch] = useState(0)
  const [failed, setFailed] = useState(false)
  const canvasRef = useRef(null)
  const retried = useRef(0)
  const target = useRef({ intensity, calm })
  target.current = { intensity, calm }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = makeContext(canvas)
    if (!gl) {
      if (retried.current < 3) {
        retried.current += 1
        setEpoch((e) => e + 1)
      } else {
        setFailed(true)
      }
      return undefined
    }
    retried.current = 0

    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs.sh || !fs.sh) {
      console.error('[joint] shader-feil:', fs.log || vs.log)
      setFailed(true)
      return undefined
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, vs.sh)
    gl.attachShader(prog, fs.sh)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[joint] link:', gl.getProgramInfoLog(prog))
      setFailed(true)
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
    const uIntensity = gl.getUniformLocation(prog, 'uIntensity')
    const uEmit = gl.getUniformLocation(prog, 'uEmit')

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      // rook is zacht: op 85% resolutie renderen is niet te zien en scheelt veel
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.85
      canvas.width = Math.max(2, Math.round(r.width * dpr))
      canvas.height = Math.max(2, Math.round(r.height * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches || target.current.calm
    const start = performance.now()
    let curI = target.current.intensity
    let raf = 0

    const draw = (now) => {
      curI += (target.current.intensity - curI) * 0.08
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduced ? 6 : (now - start) / 1000)
      gl.uniform1f(uIntensity, Math.max(0, curI))
      gl.uniform2f(uEmit, EMIT[0], EMIT[1])
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const frame = (now) => {
      draw(now)
      raf = requestAnimationFrame(frame)
    }

    resize()
    if (reduced) draw(start)
    else raf = requestAnimationFrame(frame)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const onContextLost = (e) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onContextRestored = () => setEpoch((e) => e + 1)
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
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

  const firstRun = useRef(true)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    setEpoch((e) => e + 1)
  }, [calm])

  // vangnet: de oude CSS-pluim als WebGL niet werkt
  if (failed) {
    return (
      <div className="jsm" aria-hidden="true">
        <div className="jsm-fb">
          <span className="jp jp1" />
          <span className="jp jp2" />
          <span className="jp jp3" />
          <span className="jp jp4" />
          <span className="jp jp5" />
          <span className="jp jp6" />
          <span className="jtip" />
        </div>
      </div>
    )
  }

  return (
    <div className="jsm" aria-hidden="true">
      <canvas key={epoch} ref={canvasRef} className="jsm-canvas" />
    </div>
  )
}
