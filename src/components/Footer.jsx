// Onderbalk met socials (gegevens uit menu.json)

const ICONS = {
  instagram: (
    <span className="fico ig">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" aria-hidden="true">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.1" cy="6.9" r="1.15" fill="#fff" stroke="none" />
      </svg>
    </span>
  ),
  mail: (
    <span className="fico ml">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" aria-hidden="true">
        <rect x="2.8" y="5" width="18.4" height="14" rx="2.6" />
        <path d="M3.4 6.4 12 13l8.6-6.6" />
      </svg>
    </span>
  ),
}

export default function Footer({ footer, stacked }) {
  if (!footer || !Array.isArray(footer.socials) || footer.socials.length === 0) return null
  return (
    <footer className={`ftr ${stacked ? 'ftr-stacked' : ''}`}>
      <div className="ftr-in">
        {footer.socials.map((s, i) => (
          <div className="fseg" key={i}>
            {ICONS[s.icon] || null}
            <div className="ftx">
              <div className="l1">{s.l1}</div>
              <div className="l2">{s.l2}</div>
            </div>
          </div>
        ))}
      </div>
    </footer>
  )
}
