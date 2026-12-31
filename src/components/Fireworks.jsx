// Happy New Year-vuurwerk op de achtergrond, via fireworks-js
// (https://fireworks.js.org/ — ~3 kB gzip, geen dependencies, ook op iOS Safari).
// De lib maakt zelf een canvas in deze container en beheert de rAF-lus.

import { useEffect, useRef } from 'react'
import { Fireworks } from 'fireworks-js'

export default function NewYearFireworks({ perf, calm = false }) {
  const boxRef = useRef(null)
  const calmRef = useRef(calm)
  calmRef.current = calm

  useEffect(() => {
    const box = boxRef.current
    if (!box) return undefined

    const light = (perf || {}).mode === 'light'
    const quiet = calmRef.current
    const fw = new Fireworks(box, {
      autoresize: true,
      opacity: 0.38, // langere, vollere staarten
      acceleration: 1.05,
      friction: 0.96,
      gravity: 1.4,
      // veel meer en grotere bursts; op tablet/tv iets rustiger dan op desktop
      particles: quiet ? 40 : light ? 55 : 75,
      explosion: 5,
      intensity: quiet ? 22 : light ? 32 : 42,
      traceLength: 3,
      traceSpeed: 9,
      flickering: 60,
      delay: quiet ? { min: 55, max: 100 } : { min: 30, max: 60 },
      // volledig kleurenpalet: steekt beter af tegen de groene rookachtergrond
      hue: { min: 0, max: 360 },
      brightness: { min: 55, max: 90 },
      decay: { min: 0.012, max: 0.026 },
      rocketsPoint: { min: 5, max: 95 },
      lineWidth: { explosion: { min: 1, max: 2.6 }, trace: { min: 0.9, max: 1.6 } },
      mouse: { click: false, move: false },
      sound: { enabled: false },
    })
    // let op: fw.launch() roept intern waitStop() aan en stopt daarmee de
    // doorlopende lus — dus alleen start(), de delay/intensity regelen het tempo
    fw.start()

    const onVis = () => {
      if (document.hidden) fw.stop()
      else if (!fw.isRunning) fw.start()
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      document.removeEventListener('visibilitychange', onVis)
      fw.stop(true) // dispose: verwijdert ook het canvas
    }
  }, [perf?.mode, calm])

  return <div ref={boxRef} className="ny-fireworks" aria-hidden="true" />
}
