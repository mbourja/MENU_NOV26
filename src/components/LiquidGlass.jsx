import { useEffect, useRef } from 'react'
// liquidGL is een zware lib (±100 kB minified) en wordt alleen gebruikt op de
// liggende layouts met echt glas. Dynamisch importeren houdt hem uit de
// initiële bundle: op een telefoon (portret) of met glas uit wordt hij nooit
// gedownload. De lens zelf startte al asynchroon, dus visueel verandert niets.

// ============================================================
// Externe liquidGL-lens (naughtyduk/liquidGL — MIT) over de
// menu-panelen. Elk .sec-element wordt echte, gereflecteerde
// "tinted glass": WebGPU → WebGL2 → WebGL1 → CSS backdrop-filter.
//
// Architectuur: content: false — de lens tekent ALLÉÉN het glas
// (tint + bevel + specular) in één vast canvas op z-index 1 (lib
// gebruikt lensZ-1). .board zit als positioned element op
// z-index 2 → alle resterende kaarttekst blijft DOM en dus
// exact scherp boven het glas; de rooklaag (z 0) schijnt erdoor.
//
// Prestaties: de lens is de duurste laag van de app (volle
// schermbreedte, elke frame). Daarom twee knoppen:
//   resolution  — lagere snapshot-resolutie (glas is zacht, zie je niet)
//   everyNth    — de lib rendert elke rAF; we tikken hem maar om de
//                 N frames aan. De specular beweegt langzaam, dus dat
//                 valt niet op, maar het scheelt de helft van de GPU-tijd.
// ============================================================

export default function LiquidGlass({ boardKey, perf }) {
  const lensesRef = useRef(null)
  const perfRef = useRef(perf)
  perfRef.current = perf

  useEffect(() => {
    let cancelled = false
    const p = perfRef.current || {}

    const boot = async () => {
      // wacht tot .board staat (splash, kaartwissel, layout-fit)
      for (let i = 0; i < 50; i++) {
        if (document.querySelector('.board .sec')) break
        await new Promise((r) => setTimeout(r, 80))
      }
      if (cancelled || !document.querySelector('.board .sec')) return
      try {
        const { default: liquidGL } = await import('liquid-gl')
        if (cancelled) return
        const lens = liquidGL({
          // elk menu-paneel wordt een lens; ze delen één canvas
          // (poster wrakt ze in .bcol-kolommen → gewone afstammeling)
          target: '.board .sec',
          // alleen het glas zelf — de rows blijven gewone DOM op z-index 2
          content: false,
          // de pagina-achtergrond is de refractie-helling
          snapshot: 'body',
          resolution: p.glassResolution ?? 1.25,
          engine: 'auto',
          // canvas = z-index 1, één onder .board (2): tekst boven glas
          zIndex: 2,
          // liquidGL-demo "tinted glass"-profiel, groen getint
          refraction: 0.02,
          aberration: 0.12,
          bevelDepth: 0.1,
          bevelWidth: 0.14,
          frost: 1.2,
          shadow: false,
          specular: true,
          reveal: 'fade',
          tilt: false,
          interaction: 'none',
          magnify: 1,
          tint: 'rgba(5, 20, 11, 0.42)',
        })
        if (cancelled) {
          ;(Array.isArray(lens) ? lens : [lens]).forEach((l) => l?.destroy?.())
          return
        }
        lensesRef.current = Array.isArray(lens) ? lens : [lens]

        // ---- frame-throttle ----
        // De lib heeft een eigen rAF-lus die `renderAll()` aanroept, en dat is
        // niets anders dan `window.__liquidGLRenderer__.render()`. Door die
        // methode te omwikkelen renderen we maar om de N frames.
        const nth = Math.max(1, Math.round(p.glassEveryNth ?? 2))
        const renderer = window.__liquidGLRenderer__
        if (nth > 1 && renderer && !renderer.__throttled) {
          const original = renderer.render.bind(renderer)
          let tick = 0
          renderer.render = function throttledRender(...args) {
            tick = (tick + 1) % nth
            if (tick !== 0) return
            return original(...args)
          }
          renderer.__throttled = true
          renderer.__restoreRender = () => {
            renderer.render = original
            renderer.__throttled = false
          }
        }
      } catch (e) {
        console.warn('[liquidGL] init:', e)
      }
    }
    boot()

    return () => {
      cancelled = true
      for (const l of lensesRef.current || []) {
        try { l?.destroy?.() } catch { /* weg ermee */ }
      }
      lensesRef.current = null
      // throttle terugdraaien zodat een volgende initialisatie schoon begint
      const renderer = window.__liquidGLRenderer__
      if (renderer && renderer.__restoreRender) {
        renderer.__restoreRender()
        renderer.__restoreRender = null
      }
    }
  }, [boardKey])

  return null
}
