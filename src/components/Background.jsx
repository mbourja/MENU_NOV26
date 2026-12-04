import { useEffect, useRef, useState } from 'react'
import { makeFrameGate } from '../lib/perf.js'

// ============================================================
// WebGL-achtergrond: animerende groene rook met vaste
// "aswolken" op de plekken van het origineel — rond het logo,
// rechts midden, links midden, het midden en rechtsonder —
// plus optioneel zwevende vonken. Geen WebGL? Vangnet: de
// CSS-gradient van body blijft zichtbaar. Verliest de GPU de
// context (bv. bij opstarten), dan probeert de component het
// vanzelf opnieuw op een verse canvas.
// ============================================================

const VERT_SRC = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uMode;   // 0 = pure rook, 1 = rook + vonken
uniform float uSpeed;
uniform float uGain;   // rook-intensiteit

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
  for (int i = 0; i < FBM_OCTAVES; i++) {
    v += a * vnoise(p);
    p *= 2.03;
    a *= 0.53;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * uSpeed;

  // diepe basisgradient (bijna zwart, met groene waas naar boven)
  vec3 base = mix(vec3(0.004, 0.007, 0.003), vec3(0.022, 0.040, 0.010),
                  uv.y * (1.0 - uv.x * 0.22));

  // dubbele rook met domain-warp: langzame organische werveling
  vec2 q = p * 1.25 + vec2(t * 0.032, -t * 0.018);
  float warp = fbm(q * 0.72 + vec2(t * 0.018, -t * 0.011));
  vec2 q2 = q + (warp - 0.5) * 0.72;

  float n1 = fbm(q2);
  float n2 = fbm(q2 * 1.85 - vec2(t * 0.025, t * 0.014));
  float smoke = smoothstep(0.40, 0.78, n1 * 0.72 + n2 * 0.28);

  // randen iets donkerder, maar het midden niet vermoorden (0.52)
  float edgeX = smoothstep(0.02, 0.34, min(uv.x, 1.0 - uv.x));
  float edgeY = smoothstep(0.03, 0.38, min(uv.y, 1.0 - uv.y));
  float edgeMask = 1.0 - min(edgeX, edgeY) * 0.52;

  // vaste rookwolken op de plekken van het originele menu:
  // krachtige wolk rond het logo met pluimen die er hevig afkomen,
  // plus rechts midden, links midden, het midden en rechtsonder
  float cloudLogo = smoothstep(0.55, 0.02, distance(uv, vec2(0.20, 0.17))) * 1.15;
  float cloudP1   = smoothstep(0.44, 0.02, distance(uv, vec2(0.36, 0.30))) * 0.68;
  float cloudP2   = smoothstep(0.40, 0.02, distance(uv, vec2(0.13, 0.44))) * 0.58;
  float cloudR    = smoothstep(0.55, 0.02, distance(uv, vec2(0.90, 0.38))) * 0.70;
  float cloudL    = smoothstep(0.48, 0.02, distance(uv, vec2(0.06, 0.56))) * 0.58;
  float cloudM    = smoothstep(0.50, 0.02, distance(uv, vec2(0.52, 0.52))) * 0.50;
  float cloudBR   = smoothstep(0.50, 0.02, distance(uv, vec2(0.80, 0.84))) * 0.50;
  float clouds = cloudLogo + cloudP1 + cloudP2 + cloudR + cloudL + cloudM + cloudBR;

  vec3 smokeDark = vec3(0.030, 0.110, 0.012);
  vec3 smokeMid  = vec3(0.130, 0.400, 0.030);
  vec3 smokeGlow = vec3(0.52, 0.95, 0.19);

  float density = clamp(smoke * 0.92 + clouds * 0.48, 0.0, 1.0);
  base += smokeDark * density * 0.72 * uGain * edgeMask;
  base += smokeMid  * pow(density, 1.65) * 0.42 * uGain * edgeMask;
  base += smokeGlow * pow(density, 4.2) * 0.13 * uGain * edgeMask;

  // fijne waas-aders
  float veins = smoothstep(0.63, 0.91,
    fbm(q2 * 3.25 + vec2(t * 0.040, -t * 0.025))) * smoke;
  base += vec3(0.25, 0.72, 0.07) * veins * 0.15 * uGain * edgeMask;

  // zachte halo achter het midden
  float halo = smoothstep(0.74, 0.05, length(uv - vec2(0.50, 0.46)));
  base += vec3(0.045, 0.13, 0.012) * halo * 0.24 * uGain;

  // zwevende vonken (particles-modus)
  vec2 gp = p * 3.8;
  gp.y += t * 0.50;
  vec2 id = floor(gp);
  vec2 f = fract(gp);
  vec2 rnd = vec2(hash(id), hash(id + 7.77));
  float cyc = fract(rnd.y + t * (0.045 + 0.045 * hash(id + 3.3)));
  vec2 pos = vec2(rnd.x + sin(t * 0.4 + rnd.x * 21.0) * 0.09, cyc);
  float d = length(f - pos);
  float tw = 0.5 + 0.5 * sin(uTime * 2.4 + rnd.x * 40.0);
  float glow = smoothstep(0.13, 0.0, d) * pow(tw, 2.2);
  vec3 ember = vec3(0.60, 1.0, 0.32) * glow * 0.9;

  vec3 col = mix(base, base + ember, uMode);

  // fijne filmkorrel
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.018;

  // vignet zodat het menu leesbaar blijft
  float vig = smoothstep(1.22, 0.34, length(uv - vec2(0.5)) * 1.46);
  col *= mix(0.58, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  if (!sh) return { sh: null, log: 'createShader gaf null (context weg?)' }
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    return { sh: null, log: gl.getShaderInfoLog(sh) || `glError ${gl.getError()}` }
  }
  return { sh, log: '' }
}

function makeContext(canvas) {
  const tries = [
    ['webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }],
    ['webgl', {}],
    ['experimental-webgl', {}],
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

export default function Background({ mode = 0, speed = 1, gain = 1, perf }) {
  // epoch: elke poging met een verse canvas-coördinaat (een weggevallen GPU-context
  // kan alleen op een nieuwe canvas hersteld worden)
  const [epoch, setEpoch] = useState(0)
  const canvasRef = useRef(null)
  const retried = useRef(0)
  const target = useRef({ mode, speed, gain, perf })
  target.current = { mode, speed, gain, perf }
  // hoeveel ruis-octaven de shader berekent: light/balanced zien geen verschil
  // (de bovenste octaven wegen < 0.08), maar kosten op een tablet wél frames
  const perfMode = (perf || {}).mode || 'balanced'

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl = makeContext(canvas)
    if (!gl) {
      if (retried.current < 4) {
        retried.current += 1
        console.warn(`[bg] WebGL-context onbruikbaar — retry ${retried.current}/4`)
        setEpoch((e) => e + 1)
      } else {
        console.warn('[bg] geen werkende WebGL — val terug op de stille CSS-achtergrond')
      }
      return undefined
    }
    retried.current = 0

    const octaves = perfMode === 'light' ? 4 : perfMode === 'balanced' ? 5 : 6
    const fragSrc = FRAG_SRC.replace('FBM_OCTAVES', String(octaves))
    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragSrc)
    if (!vs.sh || !fs.sh) {
      console.error('[bg] shader-feil:', fs.log || vs.log)
      canvas.style.display = 'none'
      return undefined
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, vs.sh)
    gl.attachShader(prog, fs.sh)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[bg] link:', gl.getProgramInfoLog(prog))
      canvas.style.display = 'none'
      return undefined
    }
    gl.useProgram(prog)

    // fullscreen triangle
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uMode = gl.getUniformLocation(prog, 'uMode')
    const uSpeed = gl.getUniformLocation(prog, 'uSpeed')
    const uGain = gl.getUniformLocation(prog, 'uGain')

    function resize() {
      const p = target.current.perf || {}
      const dpr = Math.min(window.devicePixelRatio || 1, p.bgDpr ?? 1.25)
      const maxW = p.bgMaxW ?? 1600
      let w = window.innerWidth * dpr
      let h = window.innerHeight * dpr
      if (w > maxW) {
        h *= maxW / w
        w = maxW
      }
      canvas.width = Math.round(w)
      canvas.height = Math.round(h)
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let curMode = target.current.mode
    let curSpeed = target.current.speed
    let curGain = target.current.gain
    let raf = 0
    // frame-budget: rook is een langzame sfeerlaag, 45/28 fps ziet niemand
    const gate = makeFrameGate((target.current.perf || {}).maxFps ?? 45)

    function draw(now) {
      // zachte overgang van modus/snelheid/intensiteit
      curMode += (target.current.mode - curMode) * 0.05
      curSpeed += (target.current.speed - curSpeed) * 0.05
      curGain += (target.current.gain - curGain) * 0.05

      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.uniform1f(uMode, curMode)
      gl.uniform1f(uSpeed, curSpeed)
      gl.uniform1f(uGain, curGain)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const frame = (now) => {
      // gate: sla tekenwerk over als het frame-budget op is
      if (gate(now)) draw(now)
      raf = requestAnimationFrame(frame)
    }
    if (reduced) {
      draw(start)
    } else {
      raf = requestAnimationFrame(frame)
    }

    const onContextLost = (e) => {
      e.preventDefault() // laat Chrome de context niet permanent droppen
      cancelAnimationFrame(raf)
      raf = 0
      console.warn('[bg] WebGL-context verbroken — wacht op herstel')
    }
    const onContextRestored = () => {
      console.info('[bg] WebGL-hersteld — verse canvas opbouwen')
      setEpoch((e) => e + 1)
    }
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)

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
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      if (!gl.isContextLost()) {
        gl.deleteBuffer(buf)
        gl.deleteShader(vs.sh)
        gl.deleteShader(fs.sh)
        gl.deleteProgram(prog)
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      }
    }
  }, [epoch, perfMode])

  return <canvas key={epoch} ref={canvasRef} className="bg-canvas" aria-hidden="true" />
}
