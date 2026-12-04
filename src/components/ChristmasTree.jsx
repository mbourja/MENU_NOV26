// Geanimeerde kerstboom — geïnspireerd op de CodePen van emotional-the-bold
// ("圣诞快乐"), maar zonder GSAP en zonder de betaalde plugins: de boom wordt
// getekend met stroke-dashoffset, de ster popt, de lampjes twinkelen en de
// deeltjes lopen via SVG animateMotion langs de boomcontour. Alles is CSS/SVG,
// dus dit kost geen WebGL-context en geen extra kB in de bundle.
//
// Wordt alléén getoond in het kerstthema, op de plek van de hand-joint.

import { useLayoutEffect, useRef } from 'react'

const ORNAMENTS = [
  [200, 120], [165, 165], [235, 165], [140, 225], [200, 225], [260, 225],
  [112, 290], [165, 290], [235, 290], [288, 290], [92, 355], [150, 355],
  [210, 355], [270, 355], [320, 355], [135, 405], [200, 405], [265, 405],
]

const PARTICLES = Array.from({ length: 26 }, (_, i) => ({
  i,
  dur: 4.6 + (i % 7) * 0.55,
  begin: -(i * 0.37),
  kind: i % 4,
}))

function Star({ x, y, s = 1 }) {
  // De positie staat op een outer <g>, zodat de CSS-schaalanimatie op de
  // path zelf de ster niet naar de oorsprong verplaatst.
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="xmas-tree-star"
        d="M0,-13 L3.8,-4 L13,-4 L5.5,2 L8.4,11 L0,6 L-8.4,11 L-5.5,2 L-13,-4 L-3.8,-4 Z"
      />
    </g>
  )
}

function Tree({ calm }) {
  return (
    <svg className={`xmas-tree-svg ${calm ? 'calm' : ''}`} viewBox="0 0 400 520" role="img" aria-label="Geanimeerde kerstboom">
      <defs>
        <linearGradient id="xmasTreeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aaa5a" />
          <stop offset="0.55" stopColor="#1d7038" />
          <stop offset="1" stopColor="#0a3d20" />
        </linearGradient>
        <radialGradient id="xmasTreeSpark">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.25" stopColor="#bfe9ff" stopOpacity="0.65" />
          <stop offset="1" stopColor="#7fd0ff" stopOpacity="0" />
        </radialGradient>
        <path
          id="xmasTreePath"
          d="M200,52 L120,215 L152,215 L82,330 L118,330 L52,430 L348,430 L282,330 L318,330 L248,215 L280,215 Z"
        />
      </defs>

      {/* sneeuwgrond */}
      <ellipse className="xmas-tree-ground" cx="200" cy="482" rx="150" ry="14" />

      {/* stam */}
      <path className="xmas-tree-trunk" d="M176,426 L224,426 L232,478 L168,478 Z" />

      {/* de drie lagen van de boom, tekenen zichzelf */}
      <path className="tree-tier t1" pathLength="1" d="M200,55 L120,215 L280,215 Z" />
      <path className="tree-tier t2" pathLength="1" d="M200,150 L82,330 L318,330 Z" />
      <path className="tree-tier t3" pathLength="1" d="M200,248 L52,430 L348,430 Z" />

      {/* contouren (fijn goud) over de lagen heen */}
      <path className="tree-edge e1" pathLength="1" d="M200,55 L120,215 L280,215 Z" />
      <path className="tree-edge e2" pathLength="1" d="M200,150 L82,330 L318,330 Z" />
      <path className="tree-edge e3" pathLength="1" d="M200,248 L52,430 L348,430 Z" />

      {/* lampjes */}
      {ORNAMENTS.map(([x, y], i) => (
        <circle
          key={i}
          className={`xmas-tree-orn o${i % 4}`}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 5 : 3.8}
          style={{ animationDelay: `${1.4 + i * 0.07}s` }}
        />
      ))}

      {/* ster op de top */}
      <circle className="xmas-tree-star-glow" cx="200" cy="48" r="26" fill="url(#xmasTreeSpark)" />
      <Star x={200} y={48} s={1.7} />

      {/* deeltjes die langs de boomcontour lopen (CodePen-idée) */}
      <g className="xmas-tree-particles">
        {PARTICLES.map(({ i, dur, begin, kind }) => (
          kind === 0
            ? <circle key={i} className="xmas-tree-particle" r={i % 3 === 0 ? 3 : 2}>
                {!calm && <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" rotate="auto"><mpath href="#xmasTreePath" /></animateMotion>}
                {calm && <animate attributeName="opacity" values="0.35;0.9;0.35" dur="3s" repeatCount="indefinite" />}
              </circle>
            : <path key={i} className={`xmas-tree-particle p${kind}`} d="M0,-2.6 L0.8,-0.8 L2.6,0 L0.8,0.8 L0,2.6 L-0.8,0.8 L-2.6,0 L-0.8,-0.8 Z">
                {!calm && <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" rotate="auto"><mpath href="#xmasTreePath" /></animateMotion>}
                {calm && <animate attributeName="opacity" values="0.35;0.9;0.35" dur="3s" repeatCount="indefinite" />}
              </path>
        ))}
      </g>

      {/* zachte glans in het midden */}
      <circle className="xmas-tree-halo" cx="200" cy="250" r="120" fill="url(#xmasTreeSpark)" />
    </svg>
  )
}

export default function ChristmasTreeIllus({ calm = false }) {
  const boxRef = useRef(null)

  // zelfde positionering als IllusImage: de boom staat exact op de schermrand
  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return undefined
    const board = el.closest('.board') || el.parentElement
    if (!board) return undefined
    const measure = () => {
      const r = board.getBoundingClientRect()
      const app = el.closest('.app')
      const edge = app ? app.getBoundingClientRect().bottom : window.innerHeight
      el.style.setProperty('--illus-drop', `${Math.max(0, Math.ceil(edge - r.bottom - 2))}px`)
    }
    measure()
    const ro = new ResizeObserver(measure)
    try {
      ro.observe(board)
      ro.observe(document.documentElement)
    } catch {}
    window.addEventListener('resize', measure)
    const t = setTimeout(measure, 120)
    return () => {
      clearTimeout(t)
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div ref={boxRef} className="illus xmas-tree on" aria-hidden="true">
      <div className="iwrap"><Tree calm={calm} /></div>
    </div>
  )
}
