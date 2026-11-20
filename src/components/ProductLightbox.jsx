import { useEffect, useRef, useState } from 'react'
import { priceFor } from '../lib/price.js'

// ============================================================
// Product-lightbox — klik op een product op de kaart.
//
// Links een procedurele WebGL-"macro-foto" van het product, rechts
// de korte uitleg: cultivar/genetica, indicatieve sterkte, effecten
// en smaak. De illustratie is een shader, geen losse afbeelding —
// dus hij schaalt mee op elke tv en tablet en laadt niets na.
//
// Vorm van de shader volgt het soort product:
//   0 = flower (bud met trichomen + pistils)
//   1 = hash   (geperste plaat met kristallen)
//   2 = edible (koekje met kruimels/chips)
//   3 = joint  (gedraaide kegel met gloeiende tip)
// ============================================================

const VERT_SRC = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`

const FRAG_SRC = `
precision highp float;

uniform vec2  uRes;
uniform float uTime;
uniform float uSeed;
uniform float uForm;
uniform float uReveal;
uniform vec3  uTint;
uniform vec3  uAccent;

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
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdBox(vec2 p, vec2 b, float r) {
  vec2 d = abs(p) - b + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

/* ---------- vormen, in een -1..1 vlak met y omhoog ---------- */

float bud(vec2 p) {
  float d = length(p) - 0.44;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float a = fi * 1.047 + uSeed * 2.3;
    float rr = 0.19 + 0.13 * hash(vec2(fi + 1.0, uSeed * 3.0));
    vec2 c = vec2(cos(a), sin(a)) * rr;
    float r0 = 0.29 + 0.10 * hash(vec2(fi + 7.0, uSeed));
    d = min(d, length(p - c) - r0);
  }
  d += 0.055 * fbm(p * 7.0 + uSeed * 5.0) - 0.025;
  return d;
}

float plate(vec2 q) {
  vec2 p = rot(-0.16 + uSeed * 0.12) * q;
  float d = sdBox(p, vec2(0.54, 0.30), 0.16);
  d += 0.035 * fbm(p * 6.0 + uSeed * 4.0) - 0.017;
  return d;
}

float cookie(vec2 q) {
  float d = length(q) - 0.50 + 0.065 * fbm(q * 4.5 + uSeed * 6.0);
  return d;
}

float joint(vec2 q) {
  vec2 p = rot(0.40) * q;
  p.x += 0.05;
  float t = clamp((p.x + 0.60) / 1.20, 0.0, 1.0);
  float w = mix(0.05, 0.19, t);
  float d = abs(p.y) - w;
  d = max(d, abs(p.x) - 0.60);
  return d;
}

float shape(vec2 p) {
  if (uForm < 0.5) return bud(p);
  if (uForm < 1.5) return plate(p);
  if (uForm < 2.5) return cookie(p);
  return joint(p);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  float t = uTime;

  /* ---------- achtergrond: diep groen met rook ---------- */
  float vig = smoothstep(1.25, 0.10, length(uv));
  vec3 col = mix(vec3(0.006, 0.012, 0.007), vec3(0.026, 0.050, 0.028), vig);
  col += uTint * fbm(uv * 2.1 + vec2(t * 0.05, -t * 0.036)) * 0.10;
  col += uTint * 0.11 * smoothstep(0.95, 0.0, length(uv - vec2(0.0, -0.42)));

  vec2 p = uv * 1.02;
  p.y += 0.05;

  float d = shape(p);
  float inside = smoothstep(0.010, -0.010, d);

  /* ---------- relief ---------- */
  float e = 0.007;
  float dx = shape(p + vec2(e, 0.0)) - shape(p - vec2(e, 0.0));
  float dy = shape(p + vec2(0.0, e)) - shape(p - vec2(0.0, e));
  vec3 n = normalize(vec3(dx, dy, 0.42));

  vec3 L = normalize(vec3(-0.52, 0.74, 0.52));
  float diff = clamp(dot(n, L), 0.0, 1.0);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, H), 0.0, 1.0), 22.0);
  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.2);

  /* ---------- basiskleur per vorm ---------- */
  vec3 base = mix(vec3(0.085, 0.200, 0.075), uTint, 0.34);
  if (uForm > 0.5 && uForm < 1.5)      base = mix(vec3(0.230, 0.135, 0.055), uAccent, 0.26);
  else if (uForm > 1.5 && uForm < 2.5) base = mix(vec3(0.255, 0.170, 0.090), uAccent, 0.20);
  else if (uForm > 2.5)                base = mix(vec3(0.300, 0.275, 0.215), uAccent, 0.12);

  /* ---------- textuur per vorm ---------- */
  float grain = fbm(p * 11.0 + uSeed * 8.0);
  float fine  = vnoise(p * 90.0);
  float sparkle = 0.0;
  float detail  = 0.0;

  if (uForm < 0.5) {
    // flower: groene vlekken, oranje pistils, glinsterende trichomen
    detail = 0.55 + 0.45 * grain;
    float pist = 1e5;
    for (int i = 0; i < 9; i++) {
      float fi = float(i);
      float a = fi * 0.70 + uSeed * 3.1 + 0.10 * sin(t * 0.5 + fi);
      vec2 dir = vec2(cos(a), sin(a));
      vec2 a0 = dir * 0.16;
      vec2 a1 = dir * (0.40 + 0.14 * hash(vec2(fi + 2.0, uSeed)));
      pist = min(pist, sdSeg(p, a0, a1));
    }
    float pistMask = smoothstep(0.012, 0.0, pist) * inside;
    sparkle = (pow(vnoise(p * 46.0 + uSeed * 20.0), 12.0) * 0.8
             + pow(vnoise(p * 27.0 - uSeed * 9.0 + t * 0.04), 10.0) * 0.5) * inside;
    base = mix(base * detail, uAccent, pistMask * 0.85);
    sparkle += pistMask * 0.35;
  } else if (uForm < 1.5) {
    // hash: matte plaat, olieglans en veel kristallen
    detail = 0.70 + 0.30 * grain;
    sparkle = pow(vnoise(p * 34.0 + uSeed * 12.0), 8.0) * 1.6 * inside;
    base *= detail;
  } else if (uForm < 2.5) {
    // edible: kruimeldeeg met stukjes chocolade
    detail = 0.72 + 0.28 * grain;
    float crumbs = step(0.72, vnoise(p * 40.0 + uSeed * 15.0));
    float chips = smoothstep(0.045, 0.075, length(fract(p * 6.0 + uSeed * 4.0) - 0.5));
    base = mix(base * detail, vec3(0.16, 0.10, 0.06), (1.0 - chips) * 0.55);
    base = mix(base, vec3(0.05, 0.035, 0.02), crumbs * 0.25);
  } else {
    // joint: papiernerf, en een gloeiende tip met rook
    detail = 0.86 + 0.14 * sin(p.x * 120.0 + p.y * 30.0);
    vec2 tipQ = rot(-0.40) * (p - vec2(0.58, -0.245));
    float ember = smoothstep(0.14, 0.0, length(tipQ * vec2(1.0, 1.9)));
    base = mix(base * detail, uAccent, ember * 0.9);
    sparkle = ember * 1.4;
    float smoke = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec2 sp = tipQ + vec2(0.02 * sin(t * 0.7 + fi), 0.10 + fi * 0.11);
      smoke += smoothstep(0.20, 0.0, length(sp * vec2(1.6, 1.0))) * (0.35 - fi * 0.08);
    }
    base += vec3(0.5, 0.55, 0.5) * smoke * 0.35 * inside;
  }

  /* ---------- samenstellen ---------- */
  vec3 surf = base * (0.42 + 0.80 * diff);
  surf += vec3(1.0, 1.0, 0.94) * spec * 0.55;
  surf += uAccent * rim * 0.55;
  surf += vec3(1.0, 1.0, 0.9) * sparkle * 0.55;

  // lichte veeg over het oppervlak (houdt het levend zonder te knipperen)
  float sweepPos = mix(-1.35, 1.35, fract(t * 0.16));
  float band = exp(-pow((uv.x - uv.y * 0.35 - sweepPos) * 5.0, 2.0));
  surf += uAccent * band * 0.10 * inside;

  // zachte schaduw onder het onderwerp
  float shadow = smoothstep(0.40, -0.05, length((uv - vec2(0.0, -0.68)) * vec2(1.0, 1.9)));
  col *= 1.0 - 0.45 * shadow * (1.0 - inside);

  // halo rond het onderwerp
  col += uTint * 0.26 * smoothstep(0.42, 0.0, abs(d)) * (1.0 - inside);

  col = mix(col, surf, inside);

  // reveal: van onderen oplichtend
  float rev = smoothstep(uReveal - 0.25, uReveal, (uv.y * 0.5 + 0.5));
  col *= mix(0.15, 1.0, rev);
  col += uAccent * 0.10 * (1.0 - rev);

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl, type, src) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error('[lightbox] shader:', gl.getShaderInfoLog(sh))
    return null
  }
  return sh
}

const hexToRgb = (hex) => {
  const h = String(hex || '#b6ff5c').replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

// "198, 255, 84" — voor rgba(var(--lb-tint-rgb), 0.2) in de CSS
const hexToCsv = (hex) =>
  hexToRgb(hex).map((v) => Math.round(v * 255)).join(', ')

// WebGL-achtergrond van de lightbox
function StrainFX({ form, tint, accent, seed }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const gl =
      canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false }) ||
      canvas.getContext('experimental-webgl', { alpha: false })
    if (!gl) {
      canvas.style.display = 'none'
      return undefined
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) return undefined

    const prog = gl.createProgram()
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('[lightbox] link:', gl.getProgramInfoLog(prog))
      return undefined
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(prog, 'uRes'),
      time: gl.getUniformLocation(prog, 'uTime'),
      seed: gl.getUniformLocation(prog, 'uSeed'),
      form: gl.getUniformLocation(prog, 'uForm'),
      reveal: gl.getUniformLocation(prog, 'uReveal'),
      tint: gl.getUniformLocation(prog, 'uTint'),
      accent: gl.getUniformLocation(prog, 'uAccent'),
    }

    const tintRgb = hexToRgb(tint)
    const accentRgb = hexToRgb(accent)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let raf = 0

    const draw = (now) => {
      const elapsed = (now - start) / 1000
      // reveal: in ~0,5 s van onderen open
      const reveal = Math.min(1, elapsed / 0.5) * 1.35
      gl.uniform2f(u.res, canvas.width, canvas.height)
      gl.uniform1f(u.time, reduced ? 4 : elapsed)
      gl.uniform1f(u.seed, seed)
      gl.uniform1f(u.form, form)
      gl.uniform1f(u.reveal, reveal)
      gl.uniform3f(u.tint, tintRgb[0], tintRgb[1], tintRgb[2])
      gl.uniform3f(u.accent, accentRgb[0], accentRgb[1], accentRgb[2])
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

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      if (!gl.isContextLost()) {
        gl.deleteBuffer(buf)
        gl.deleteShader(vs)
        gl.deleteShader(fs)
        gl.deleteProgram(prog)
      }
    }
  }, [form, tint, accent, seed])

  return <canvas ref={canvasRef} className="lb-fx" aria-hidden="true" />
}

// prijsregel: "18.50" per 1.0 GR, en bij meerdere gewichten de doorgerekende
// prijzen (zelfde regel als op de kaart: prijs × gewicht, geen korting)
function priceRows(item, weights) {
  const base = String(item.price || '').trim()
  if (!base) return []
  if (!Array.isArray(weights) || weights.length < 2) return []
  return weights.map((w, i) => ({ label: `${w} G`, value: i === 0 ? base : priceFor(base, w) }))
}

export default function ProductLightbox({ data, onClose }) {
  const closeRef = useRef(null)
  const [shown, setShown] = useState(false)

  // Escape sluit dit paneel (vóór de rest van de sneltoetsen)
  useEffect(() => {
    if (!data) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [data, onClose])

  useEffect(() => {
    if (!data) return undefined
    const raf = requestAnimationFrame(() => setShown(true))
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus?.()
    return () => {
      cancelAnimationFrame(raf)
      setShown(false)
      document.body.style.overflow = prev
    }
  }, [data])

  if (!data) return null

  const { info, item, sectionName, unit, weights } = data
  const rows = priceRows(item, weights)
  const price = String(item.price || '').trim()

  return (
    <div
      className={`lb-ov${shown ? ' on' : ''}`}
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="lb"
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        style={{
          '--lb-tint': info.tint,
          '--lb-accent': info.accent,
          '--lb-tint-rgb': hexToCsv(info.tint),
          '--lb-accent-rgb': hexToCsv(info.accent),
        }}
      >
        <button ref={closeRef} type="button" className="lb-x" onClick={onClose} aria-label="Sluiten">
          ✕
        </button>

        <div className="lb-hero">
          <StrainFX form={info.form} tint={info.tint} accent={info.accent} seed={info.seed} />
          <span className="lb-tag">{info.classLabel}</span>
        </div>

        <div className="lb-body">
          <div className="lb-kicker">
            {sectionName}
            {unit ? <span className="lb-kicker-unit">{unit}</span> : null}
          </div>
          <h2 className="lb-name">
            {item.name}
            {item.flag === 'us' ? <span className="lb-flag" aria-hidden="true" /> : null}
          </h2>

          {price ? (
            <div className="lb-price">
              <span className="lb-price-main">{price}</span>
              {unit ? <span className="lb-price-unit">per {unit}</span> : null}
            </div>
          ) : null}

          {rows.length ? (
            <div className="lb-weights">
              {rows.map((r) => (
                <span className="lb-weight" key={r.label}>
                  <b>{r.label}</b>
                  {r.value}
                </span>
              ))}
            </div>
          ) : null}

          <p className="lb-blurb">{info.blurb}</p>

          <dl className="lb-meta">
            <div>
              <dt>Genetics</dt>
              <dd>{info.lineage}</dd>
            </div>
            <div>
              <dt>THC</dt>
              <dd>{info.thc}</dd>
            </div>
            {info.flavour ? (
              <div>
                <dt>Flavour</dt>
                <dd>{info.flavour}</dd>
              </div>
            ) : null}
          </dl>

          {info.effects.length ? (
            <div className="lb-effects">
              {info.effects.map((f) => (
                <span className="lb-effect" key={f}>
                  {f}
                </span>
              ))}
            </div>
          ) : null}

          <p className="lb-note">{info.note}</p>
        </div>
      </div>
    </div>
  )
}
