import { useEffect, useRef } from 'react'
import logoUrl from '../assets/logo.webp'

// Neon-logo: het witlogo (ingebundelde logo.webp) wordt bij laden met canvas
// ingekleurd in neongroen (alphakanaal blijft behouden) en krijgt gloed
// via CSS drop-shadows. Lang ingedrukt houden opent het instellingenpaneel.
//
// In kerstmodus (xmas) komt er een vilten kerstmuts op het logo: een DOM-
// overlay in plaats van een canvas-tekening, zodat hij meeschaalt met het
// logo en niet vastzit aan de pixelafmetingen van de afbeelding.

export default function NeonLogo({ src = logoUrl, onLongPress, title, xmas = false }) {
  const canvasRef = useRef(null)
  const pressTimer = useRef(null)

  useEffect(() => {
    let dead = false
    const img = new Image()
    img.src = src
    img.onload = () => {
      if (dead) return
      const c = canvasRef.current
      if (!c) return
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      const ctx = c.getContext('2d')
      ctx.clearRect(0, 0, c.width, c.height)
      ctx.drawImage(img, 0, 0)
      // wit -> neongroen
      ctx.globalCompositeOperation = 'source-in'
      const g = ctx.createLinearGradient(0, 0, 0, c.height)
      g.addColorStop(0, '#daffa2')
      g.addColorStop(0.55, '#c3ff55')
      g.addColorStop(1, '#9df02e')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, c.width, c.height)
    }
    img.onerror = () => {
      console.warn('[logo] kon', img.src, 'niet laden')
    }
    return () => {
      dead = true
    }
  }, [src])

  const startPress = () => {
    if (!onLongPress) return
    clearTimeout(pressTimer.current)
    pressTimer.current = setTimeout(onLongPress, 650)
  }
  const cancelPress = () => clearTimeout(pressTimer.current)

  return (
    <div
      className={`logo ${xmas ? 'logo-xmas' : ''}`}
      title={title || 'Happy Days — hou ingedrukt voor instellingen'}
      onPointerDown={startPress}
      onPointerUp={cancelPress}
      onPointerLeave={cancelPress}
      onPointerCancel={cancelPress}
    >
      <canvas ref={canvasRef} />

      {xmas && (
        <>
          {/* vilten kerstmuts, schuin op de linkerbovenhoek van het logo */}
          <span className="xmas-hat" aria-hidden="true">
            <span className="xmas-hat-cone" />
            <span className="xmas-hat-brim" />
            <span className="xmas-hat-pom" />
          </span>
          {/* sterretjes rond het logo */}
          <span className="xmas-star s1" aria-hidden="true">✦</span>
          <span className="xmas-star s2" aria-hidden="true">✧</span>
          <span className="xmas-star s3" aria-hidden="true">✦</span>
        </>
      )}
    </div>
  )
}
