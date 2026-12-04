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
import { makeFrameGate } from '../lib/perf.js'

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
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.52;
  }
  return v;
}

// lampje: kleine kern + bescheiden halo (geen wash-out meer)
vec3 bulb(vec2 frag, vec2 pos, float r, vec3 col, float phase) {
  float d = length(frag - pos);
  float core = smoothstep(r, r * 0.45, d);
  float halo = smoothstep(r * 2.2, r * 0.6, d);
  float tw = 0.74 + 0.26 * sin(uTime * 1.5 + phase);
  if (uCalm > 0.5) tw = 1.0;
  // kleinere kern, rustigere gloed: minder druk op de kaart
  return col * (core * 0.92 + halo * 0.12) * tw;
}

// ---- sneeuwvlok: één cel per rooster, zacht heen en weer, eigen tempo ----
float snowLayer(vec2 uv, float aspect, float scale, float speed, float seed, float size) {
  vec2 g = vec2(uv.x * aspect, uv.y) * scale;
  g.y += uTime * speed;                       // vallende sneeuw (y vanaf onder)
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float r  = hash(id + seed);
  float r2 = hash(id + seed + 17.31);
  vec2 off = vec2(r - 0.5, r2 - 0.5) * 0.72;
  off.x += sin(uTime * 0.7 + r * 21.0) * 0.10; // zijwaartse drift
  float d = length(f - off);
  float core = smoothstep(size, size * 0.15, d);
  float halo = smoothstep(size * 3.2, size * 0.4, d) * 0.25;
  float tw = 0.62 + 0.38 * sin(uTime * 2.2 + r * 37.0);
  if (uCalm > 0.5) tw = 1.0;
  return (core + halo) * tw * (0.45 + 0.55 * r2);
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
    // dicht tegen de rand, zodat de lampjes bij de box horen en niet los
    // in de ruimte ernaast zweven
    float off = R * 0.9;

    // Alles wat we tekenen zit in een smalle band rond de kaart. Pixels
    // daarbuiten (en pixels in een ándere kaart) eerst weggooien: anders
    // loopt de lampenlus hier honderden keren per pixel, ook op plekken
    // waar nooit iets getekend wordt. Dat was de hoofdreden van de
    // traagheid op tablets/tv's in de kerstperiode.
    float outside = max(abs(frag.x - (lo.x + hi.x) * 0.5) - r.z * 0.5,
                        abs(frag.y - (lo.y + hi.y) * 0.5) - r.w * 0.5);
    if (outside > off + r.w * 0.22 + R * 3.0) continue;

    // sneeuw op de bovenrand van de kaart (buiten de inhoud, dus de tekst
    // blijft scherp en leesbaar)
    float capX = smoothstep(lo.x, lo.x + 6.0, frag.x) *
                 smoothstep(hi.x, hi.x - 6.0, frag.x);
    float cap = smoothstep(1.5, 0.0, abs(frag.y - hi.y - 0.5)) * capX;
    acc += vec3(0.90, 0.97, 1.0) * cap * 0.08;

    // ---- slinger: ligt OP de bovenrand van de box. Slechts een heel flauwe
    // buiging (max ~3 px), geen zwevende boog boven de kaart. ----
    float arcH = min(R * 0.8, r.w * 0.012);
    float gx = frag.x - lo.x;
    if (gx > -R && gx < r.z + R && frag.y > hi.y - 1.0 && frag.y < hi.y + arcH + R * 2.0) {
      float u = clamp(gx / r.z, 0.0, 1.0);
      float arc = hi.y + 1.0 + arcH * sin(u * 3.14159);
      float thick = R * (0.20 + 0.10 * W);
      float strand = smoothstep(thick, 0.0, abs(frag.y - arc));
      vec3 gCol = mix(vec3(0.08, 0.34, 0.12), vec3(0.26, 0.72, 0.24),
                      sin(u * 8.0 + uTime * 0.25) * 0.5 + 0.5);
      acc += gCol * strand * 0.85;

      // een paar ballen op gelijke afstand langs die ene boog (max 5)
      float balls = clamp(floor(r.z / 110.0), 2.0, 5.0);
      float cell = min(floor(u * balls), balls - 1.0);
      float cu = (cell + 0.5) / balls;
      vec2 orb = vec2(lo.x + cu * r.z, hi.y + 1.0 + arcH * sin(cu * 3.14159));
      float pick = fract(seed + cell * 0.61 + 0.2);
      vec3 oc = pick < 0.45 ? cRed : pick < 0.75 ? cGold : cWhite;
      acc += bulb(frag, orb, R * 0.85, oc, cell * 2.3);
    }

    // ---- lampjes langs de buitenrand: ruimer uit elkaar, dus minder lichtjes ----
    float perim = 2.0 * r.z + 2.0 * r.w;
    float sp = R * (9.0 + 2.0 * W);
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

  // ---------- sneeuw: drie lagen met diepte ----------
  vec2 uv = frag / uRes;
  float aspect = uRes.x / uRes.y;
  float s1 = snowLayer(uv, aspect, 9.0, 0.055, 3.7, 0.105);
  float s2 = snowLayer(uv, aspect, 15.0, 0.095, 11.2, 0.078);
  float s3 = snowLayer(uv, aspect, 25.0, 0.150, 27.9, 0.055);
  acc += vec3(0.90, 0.97, 1.0) * (s1 * 0.42 + s2 * 0.62 + s3 * 0.82) * 0.48;

  // ---------- ijs op de schermranden (alleen daar rekenen) ----------
  float edge = min(min(uv.x, 1.0 - uv.x) * aspect, min(uv.y, 1.0 - uv.y));
  if (edge < 0.20) {
    vec2 fp = vec2(uv.x * aspect, uv.y);
    float n = fbm(fp * 9.0 + vec2(uTime * 0.01, 0.0));
    float crystal = smoothstep(0.52, 0.88, fbm(fp * 26.0 + n * 2.0));
    float frost = smoothstep(0.18, 0.0, edge + (n - 0.5) * 0.06);
    // zachte ijskristallen — geen harde hash-blokjes, zodat het ijs niet
    // als vierkante pixels op de kaart heen leest
    acc += vec3(0.58, 0.82, 1.0) * frost * (0.10 + crystal * 0.16);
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

export default function ChristmasFx({ active = false, calm = false, weight = 1, perf }) {
  const canvasRef = useRef(null)
  const [epoch, setEpoch] = useState(0)
  const retried = useRef(0)
  const target = useRef({ calm, weight, perf })
  target.current = { calm, weight, perf }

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
      // zelfde frame-budget als de andere sfeerlagen: light = 0.5× smokeDpr,
      // dus op een tablet/tv vier keer minder pixels dan voorheen
      const p = target.current.perf || {}
      dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (p.smokeDpr ?? 0.68)
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr))
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      collect()
    }
    resize()

    const start = performance.now()
    let raf = 0
    const gate = makeFrameGate((target.current.perf || {}).maxFps ?? 45)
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
      if (gate(now)) draw(now)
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
    // achtergrondtab: geen frames tekenen (een verborgen kerstlaag kost niets)
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (!raf) {
        raf = requestAnimationFrame(frame)
      }
    }
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)
    window.addEventListener('resize', resize)
    document.addEventListener('scroll', collect, true)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(poll)
      window.removeEventListener('resize', resize)
      document.removeEventListener('scroll', collect, true)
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
  }, [epoch, active])

  if (!active) return null
  return <canvas key={epoch} ref={canvasRef} className="xmas-canvas" aria-hidden="true" />
}
