// Strain-legenda: Sativa / Indica / Hybrid + "pure joints"-weetje.
// Alleen zichtbaar op kaarten met legend="yes".

export default function Legend({ legend }) {
  const parts = legend.note ? legend.note.split(/\b(Only|not)\b/) : []
  return (
    <aside className="legend">
      <div className="lg-rows">
        {legend.strains.map((s) => (
          <div className="lg-row" key={s.name}>
            <span className={`lp lp-${s.color}`}>{s.name}</span>
            <span className="lg-tx">{s.text}</span>
          </div>
        ))}
      </div>
      <div className="pure">
        {parts.map((p, i) =>
          p === 'Only' || p === 'not' ? <b key={i}>{p}</b> : <span key={i}>{p}</span>,
        )}
      </div>
    </aside>
  )
}
