// Zwevende bedieningsbalk: kaart-switch, achtergrondwissel, layout, fullscreen, instellingen.
// Verbergt zichzelf na 7 s inactiviteit (App regelt dat).

const IC = {
  smoke: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2" />
      <path d="M6 10c2 0 2-1.6 4-1.6S12 10 14 10s2-1.6 4-1.6" />
      <path d="M8 19c2 0 2-1.6 4-1.6s2 1.6 4 1.6" />
    </svg>
  ),
  sparkle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M19 16.5l0.9 2.6 2.6 0.9-2.6 0.9-0.9 2.6-0.9-2.6-2.6-0.9 2.6-0.9z" strokeWidth="1.3" />
    </svg>
  ),
  layout: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="4" width="7" height="6" rx="1.4" />
      <rect x="14" y="4" width="7" height="10" rx="1.4" />
      <rect x="3" y="14" width="7" height="6" rx="1.4" />
      <rect x="14" y="18" width="7" height="2" rx="1" />
    </svg>
  ),
  pencil: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19l-4 1z" />
      <path d="M14.5 6.5l3 3" />
    </svg>
  ),
  expand: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9" />
      <path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9" />
      <path d="M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15" />
      <path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15" />
    </svg>
  ),
  gear: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
    </svg>
  ),
}

export default function Controls({
  hidden,
  cards,
  cardIdx,
  onSelect,
  layout,
  onCycleLayout,
  bgMode,
  onToggleBg,
  onFullscreen,
  onSettings,
  onMaker,
}) {
  const layoutNames = { poster: 'Poster', board: 'Bord', portrait: 'Portret' }
  return (
    <div className={`ctl ${hidden ? 'hide' : ''}`}>
      {cards.map((c, i) => (
        <button key={c.id} className={i === cardIdx ? 'on' : ''} onClick={() => onSelect(i)}>
          {c.label}
        </button>
      ))}
      <button
        className="ib"
        title={`Achtergrond: ${bgMode ? 'rook + vonken' : 'rook'} — tik om te wisselen`}
        onClick={onToggleBg}
      >
        {bgMode ? IC.sparkle : IC.smoke}
      </button>
      <button
        className="ib"
        title={`Layout: ${layoutNames[layout] || layout} — tik voor de volgende`}
        onClick={onCycleLayout}
      >
        {IC.layout}
      </button>
      <button className="ib" title="Volledig scherm aan/uit" onClick={onFullscreen}>
        {IC.expand}
      </button>
      <button className="ib" title="Menu Maker — menu bewerken (M)" onClick={onMaker}>
        {IC.pencil}
      </button>
      <button className="ib" title="Instellingen" onClick={onSettings}>
        {IC.gear}
      </button>
    </div>
  )
}
