// Kerst-FX (WebGL-laag).
//
// Twee soorten decor, allebei BUITEN de sectie-kaarten getekend zodat de
// strain-kleurtjes (groen/oranje/rood) en de prijzen altijd leesbaar
// blijven:
//   • een slinger met ballen bóven elke sectiekop;
//   • lampjes langs de buitenrand van elke kaart (net buiten de rand).
//
// De "gewicht"-schuif (uWeight) bepaalt hoe dik de slinger en hoe groot de
// lampen zijn: laag = fijne kerstlampjes, hoog = stevige gloeilampen.

import { useEffect, useRef, useState } from 'react'

const VERT_SRC = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uCount;
uniform vec4  uRects[12];   // x, y (linksonder, px), w, h
uniform float uCalm;
uniform float uWeight;      // 0.5 .. 2.5 — dikte van slinger + lampen

// maximaal aantal lampjes per kaart; de opbouw hieronder zorgt dat we
// er nooit overheen gaan (anders valt bij korte/brede secties zoals
// EDIBLES de helft van de rand weg)
const int MAXLAMP = 72;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// lampje: kleine kern + bescheiden halo (geen wash-out meer)
vec3 bulb(vec2 frag, vec2 pos, float r, vec3 col, float phase) {
  float d = length(frag - pos);
  float core = smoothstep(r, r * 0.45, d);
  float halo = smoothstep(r * 2.6, r * 0.6, d);
  float tw = 0.70 + 0.30 * sin(uTime * 1.7 + phase);
  if (uCalm > 0.5) tw = 1.0;
  return col * (core * 1.0 + halo * 0.20) * tw;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec3 acc = vec3(0.0);

  vec3 cRed   = vec3(1.00, 0.18, 0.22);
  vec3 cGreen = vec3(0.28, 1.00, 0.38);
  vec3 cGold  = vec3(1.00, 0.82, 0.30);
  vec3 cWhite = vec3(0.94, 1.00, 0.96);

  float W = clamp(uWeight, 0.4, 3.0);

  for (int i = 0; i < 12; i++) {
    if (float(i) >= uCount) break;
    vec4 r = uRects[i];
    vec2 lo = r.xy;
    vec2 hi = r.xy + r.zw;
    if (r.z < 4.0 || r.w < 4.0) continue;

    // ---- BELANGRIJK: nooit over de kaart zelf tekenen ----
    if (frag.x > lo.x + 2.0 && frag.x < hi.x - 2.0 &&
        frag.y > lo.y + 2.0 && frag.y < hi.y - 2.0) continue;

    float seed = hash(lo * 0.013);

    // lampgrootte schaalt met de KORTE zijde, zodat een lage sectie
    // (EDIBLES) niet met reuzenlampen komt te zitten
    float R = clamp(min(r.z, r.w) * 0.016, 1.9, 5.5) * (0.8 + 0.3 * W);

    // ---- slinger bóven de sectiekop ----
    // niet hoger dan 12% van de kaarthoogte, anders raakt hij de sectie
    // erboven (dat ging mis bij EDIBLES onder HASH)
    float arcH = min(R * 5.2, r.w * 0.10) ;
    float gx = frag.x - lo.x;
    if (gx > -R && gx < r.z + R && frag.y > hi.y - 1.0 && frag.y < hi.y + arcH * 2.0) {
      float count = max(2.0, floor(r.z / (R * 9.0)));
      float seg = r.z / count;
      float u = fract(gx / seg);
      float arc = hi.y + R * 0.65 + arcH * sin(u * 3.14159);

      float thick = R * (0.26 + 0.18 * W);
      float strand = smoothstep(thick, 0.0, abs(frag.y - arc));
      vec3 gCol = mix(vec3(0.06, 0.34, 0.10), vec3(0.24, 0.78, 0.22),
                      sin(u * 16.0 + uTime * 0.35) * 0.5 + 0.5);
      acc += gCol * strand * 0.72;

      // kerstbal in het midden van elk boogje
      float cell = floor(gx / seg);
      vec2 orb = vec2(lo.x + (cell + 0.5) * seg, hi.y + R * 0.65 + arcH);
      float pick = fract(seed + cell * 0.61 + 0.2);
      vec3 oc = pick < 0.45 ? cRed : pick < 0.75 ? cGold : cWhite;
      acc += bulb(frag, orb, R * 0.95, oc, cell * 2.3);
    }

    // ---- lampjes langs de buitenrand ----
    float off = R * 1.5;
    float perim = 2.0 * r.z + 2.0 * r.w;
    float sp = R * (5.0 + 1.4 * W);
    // nooit meer lampen dan MAXLAMP: spreid ze dan verder uit
    if (perim / sp > float(MAXLAMP)) sp = perim / float(MAXLAMP);
    if (sp < 4.0) sp = 4.0;

    float nx = max(1.0, floor(r.z / sp));
    float ny = max(1.0, floor(r.w / sp));
    float total = nx * 2.0 + ny * 2.0;

    for (int k = 0; k < MAXLAMP; k++) {
      float fk = float(k);
      if (fk >= total) break;
      vec2 pos;
      float idx;
      if (fk < nx) {                       // boven
        pos = vec2(lo.x + (fk + 0.5) * (r.z / nx), hi.y + off);
        idx = fk;
      } else if (fk < nx * 2.0) {          // onder
        pos = vec2(lo.x + (fk - nx + 0.5) * (r.z / nx), lo.y - off);
        idx = fk + 7.0;
      } else if (fk < nx * 2.0 + ny) {     // links
        pos = vec2(lo.x - off, lo.y + (fk - nx * 2.0 + 0.5) * (r.w / ny));
        idx = fk + 13.0;
      } else {                             // rechts
        pos = vec2(hi.x + off, lo.y + (fk - nx * 2.0 - ny + 0.5) * (r.w / ny));
        idx = fk + 23.0;
      }
      float pick = fract(seed + idx * 0.37);
      vec3 col = pick < 0.28 ? cRed : pick < 0.56 ? cGreen : pick < 0.82 ? cGold : cWhite;
      acc += bulb(frag, pos, R, col, idx * 1.7 + seed * 9.0);
    }
  }

  float a = clamp(max(acc.r, max(acc.g, acc.b)), 0.0, 1.0);
  vec3 col = acc / max(a, 1e-4);
  gl_FragColor = vec4(col, a * 0.95);
}
`

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[kerst] shader:', gl.getShaderInfoLog(sh))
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

const MAX = 12

export default function ChristmasFx({ active = false, calm = false, weight = 1 }) {
  const canvasRef = useRef(null)
  const [epoch, setEpoch] = useState(0)
  const retried = useRef(0)
  const target = useRef({ calm, weight })
  target.current = { calm, weight }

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
      console.warn('[kerst] link:', gl.getProgramInfoLog(prog))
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
    const uCount = gl.getUniformLocation(prog, 'uCount')
    const uRects = gl.getUniformLocation(prog, 'uRects[0]')
    const uCalm = gl.getUniformLocation(prog, 'uCalm')
    const uWeight = gl.getUniformLocation(prog, 'uWeight')

    const rects = new Float32Array(MAX * 4)
    let count = 0
    let dpr = 1

    const collect = () => {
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

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr))
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      collect()
    }
    resize()

    const start = performance.now()
    let raf = 0
    const draw = (now) => {
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, (now - start) / 1000)
      gl.uniform1f(uCount, count)
      gl.uniform4fv(uRects, rects)
      gl.uniform1f(uCalm, target.current.calm ? 1 : 0)
      gl.uniform1f(uWeight, target.current.weight ?? 1)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const frame = (now) => {
      draw(now)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const poll = setInterval(collect, 350)
    const onLost = (e) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onRestored = () => setEpoch((e) => e + 1)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    window.addEventListener('resize', resize)
    document.addEventListener('scroll', collect, true)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(poll)
      window.removeEventListener('resize', resize)
      document.removeEventListener('scroll', collect, true)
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
  return <canvas key={epoch} ref={canvasRef} className="xmas-canvas" aria-hidden="true" />
}
