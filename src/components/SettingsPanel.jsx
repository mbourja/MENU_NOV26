// Instellingenpaneel — licht van opzet, geopend met 5× tikken op het scherm
// (of de S-toets / lang indrukken op het logo). Wijzigingen worden live
// toegepast en per apparaat in localStorage bewaard; public/menu.json blijft
// de standaard voor alle schermen samen.

function NewBadge() {
  return <span className="st-new">NEW</span>
}

export default function SettingsPanel({
  device,
  onDevice,
  profile,
  onPatch,
  onReset,
  onClose,
  onFullscreen,
}) {
  const ts = profile.textScale ?? 1

  return (
    <div
      className="st-ov"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="st" role="dialog" aria-modal="true" aria-label="Menu-instellingen">
        <div className="st-head">
          <div>
            <h2>Menu-instellingen</h2>
            <p className="st-sub">
              Profiel <b>{device}</b> — geldt alleen op dit scherm
            </p>
          </div>
          <button className="st-x" onClick={onClose} title="Sluiten (Esc)" aria-label="Sluiten">
            ✕
          </button>
        </div>

        <h3 className="st-sec">Weergave</h3>

        <div className="st-row">
          <label htmlFor="st-dev">Apparaatprofiel</label>
          <select id="st-dev" value={device} onChange={(e) => onDevice(e.target.value)}>
            <option value="tv">TV (groot scherm)</option>
            <option value="ipad">iPad / tablet</option>
            <option value="mobiel">Mobiele telefoon</option>
          </select>
        </div>

        <div className="st-row">
          <label htmlFor="st-lay">Layout</label>
          <select
            id="st-lay"
            value={profile.layout || 'auto'}
            onChange={(e) => onPatch({ layout: e.target.value })}
          >
            <option value="auto">Automatisch (meedraaien)</option>
            <option value="poster">Poster — 3 kolommen</option>
            <option value="board">Board — 2 kolommen (XL)</option>
            <option value="portrait">Portret — gestapeld</option>
          </select>
        </div>

        <div className="st-row">
          <label htmlFor="st-ts">Lettergrootte</label>
          <div className="st-rng">
            <input
              id="st-ts"
              type="range"
              min="0.7"
              max="2"
              step="0.05"
              value={ts}
              onChange={(e) => onPatch({ textScale: parseFloat(e.target.value) || 1 })}
            />
            <span className="st-val">{ts.toFixed(2)}×</span>
          </div>
        </div>

        <div className="st-row">
          <label htmlFor="st-ill">Neon-illustratie tonen</label>
          <input
            id="st-ill"
            type="checkbox"
            checked={profile.showIllustration !== false}
            onChange={(e) => onPatch({ showIllustration: e.target.checked })}
          />
        </div>

        <h3 className="st-sec">
          Kaart &amp; rook <NewBadge />
        </h3>

        <div className="st-row">
          <label htmlFor="st-fx">
            WebGL-kaartlaag <NewBadge />
          </label>
          <input
            id="st-fx"
            type="checkbox"
            checked={profile.menuFx !== false}
            onChange={(e) => onPatch({ menuFx: e.target.checked })}
          />
        </div>

        <div className={`st-row ${profile.menuFx === false ? 'st-off' : ''}`}>
          <label htmlFor="st-glow">
            Kaart-gloed <NewBadge />
          </label>
          <div className="st-rng">
            <input
              id="st-glow"
              type="range"
              min="0.2"
              max="2"
              step="0.05"
              disabled={profile.menuFx === false}
              value={profile.fxGlow ?? 1}
              onChange={(e) => onPatch({ fxGlow: parseFloat(e.target.value) || 1 })}
            />
            <span className="st-val">{(profile.fxGlow ?? 1).toFixed(2)}×</span>
          </div>
        </div>

        <div className="st-row">
          <label htmlFor="st-smoke">
            Joint-rook dichtheid <NewBadge />
          </label>
          <div className="st-rng">
            <input
              id="st-smoke"
              type="range"
              min="0"
              max="2"
              step="0.05"
              value={profile.smokeIntensity ?? 1}
              onChange={(e) => onPatch({ smokeIntensity: parseFloat(e.target.value) || 0 })}
            />
            <span className="st-val">{(profile.smokeIntensity ?? 1).toFixed(2)}×</span>
          </div>
        </div>

        <div className="st-row">
          <label htmlFor="st-calm">
            Beweging verminderen <NewBadge />
          </label>
          <input
            id="st-calm"
            type="checkbox"
            checked={!!profile.calm}
            onChange={(e) => onPatch({ calm: e.target.checked })}
          />
        </div>

        <div className="st-row">
          <label htmlFor="st-bg">Achtergrond</label>
          <select
            id="st-bg"
            value={profile.background || 'smoke'}
            onChange={(e) => onPatch({ background: e.target.value })}
          >
            <option value="smoke">Animerende rook</option>
            <option value="particles">Rook + vonken</option>
          </select>
        </div>

        <div className="st-row">
          <label htmlFor="st-sp">Rook-snelheid</label>
          <input
            id="st-sp"
            className="st-num"
            type="number"
            min="0.1"
            max="3"
            step="0.1"
            value={profile.bgSpeed ?? 1}
            onChange={(e) =>
              onPatch({ bgSpeed: Math.min(3, Math.max(0.1, parseFloat(e.target.value) || 1)) })
            }
          />
        </div>

        <div className="st-row">
          <label htmlFor="st-rot">Auto-wissel (sec, 0 = uit)</label>
          <input
            id="st-rot"
            className="st-num"
            type="number"
            min="0"
            max="600"
            step="1"
            value={profile.rotationSeconds ?? 0}
            onChange={(e) =>
              onPatch({ rotationSeconds: Math.max(0, parseFloat(e.target.value) || 0) })
            }
          />
        </div>

        <div className="st-actions">
          <button onClick={onFullscreen}>Volledig scherm</button>
          <button onClick={onReset}>Profiel herstellen</button>
          <button className="primary" onClick={onClose}>
            Klaar
          </button>
        </div>

        <p className="st-tip">
          <b>Tik 5× op het scherm</b> om dit paneel te openen (S werkt ook). Geef elk scherm zijn
          eigen link — <code>?device=tv</code>, <code>?device=ipad</code> of{' '}
          <code>?device=mobiel</code>. <code>public/menu.json</code> (of de Menu Maker, toets M)
          blijft de standaard voor overal.
        </p>
      </div>
    </div>
  )
}
