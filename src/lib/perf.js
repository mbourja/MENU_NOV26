// ============================================================
// Prestaties — één centrale presets-tabel voor alle WebGL-lagen.
//
// Gemeten op tv-formaat (1920×1080, alle effecten aan): het liquidGL-paneel
// kost het meest, daarna het achtergrond-canvas en de joint-rook, plus een
// deel door de zware CSS-lagen (blur + mix-blend-mode + korrel-animatie).
//
// De presets verlagen niet de kwaliteit van het *menu* (tekst blijft DOM en
// even scherp) maar het aantal pixels en frames van de sfeerlagen — die zijn
// toch zacht en langzaam, dus daar zie je niets van.
//
//   full      — alles onbeperkt (krachtige desktop)
//   balanced  — 45 fps, lagere resoluties (standaard)
//   light     — 28 fps, lage resoluties, zware CSS-lagen uit (tv/tablet)
// ============================================================

export const PERF_MODES = ['full', 'balanced', 'light']

const PRESETS = {
  full: {
    mode: 'full',
    maxFps: 0,          // 0 = onbeperkt
    bgDpr: 1.5,
    bgMaxW: 2200,
    smokeDpr: 0.85,
    glassResolution: 1.6,
    glassEveryNth: 1,
    heavyCss: true,
  },
  balanced: {
    mode: 'balanced',
    maxFps: 45,
    bgDpr: 1.25,
    bgMaxW: 1600,
    smokeDpr: 0.68,
    glassResolution: 1.25,
    glassEveryNth: 2,
    heavyCss: true,
  },
  light: {
    mode: 'light',
    maxFps: 28,
    bgDpr: 1.0,
    bgMaxW: 1280,
    smokeDpr: 0.5,
    glassResolution: 1.0,
    glassEveryNth: 3,
    heavyCss: false,
  },
}

export function perfPreset(mode) {
  return PRESETS[mode] || PRESETS.balanced
}

/**
 * Frame-poort voor een requestAnimationFrame-lus: de lus blijft goedkoop
 * doorlopen, maar het tekenwerk wordt overgeslagen als het budget op is.
 * Zo zakt het GPU-gebruik zonder dat de animatie gaat haperen.
 */
export function makeFrameGate(maxFps) {
  if (!maxFps || maxFps <= 0) return () => true
  // kleine marge: 1,5 ms, anders valt elk tweede frame net buiten het budget
  const minMs = 1000 / maxFps - 1.5
  let last = -1e9
  return (now) => {
    if (now - last < minMs) return false
    last = now
    return true
  }
}
