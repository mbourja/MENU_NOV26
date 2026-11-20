// Sidebar instellingen — schuift in van rechts, met meer grafische
// instellingen (vignet, noise, rook, gloed, lettertype, tekstgrootte).
// Wordt geopend via de ⚙-knop of toets S.

import { useState } from 'react'

const FONTS = [
  'Poppins', 'Roboto', 'Inter', 'Montserrat', 'Oswald',
  'Playfair Display', 'Bebas Neue', 'Lobster', 'Pacifico',
]

// kleurpresets voor de wissel-knop (zelfde ids als App.jsx → SMB_COLORS):
// sw1/sw2 zijn de demo-kleuren van het swatch-knopje zelf
const SMB_SWATCHES = [
  { id: 'neon',   label: 'Neon-groen',  sw1: '#ceff64', sw2: '#9ee02c' },
  { id: 'wit',    label: 'Wit',         sw1: '#f7fcef', sw2: '#d6e2cb' },
  { id: 'rood',   label: 'Rood',        sw1: '#ff7a7a', sw2: '#e64539' },
  { id: 'oranje', label: 'Oranje',      sw1: '#ffc46b', sw2: '#f6832c' },
  { id: 'blauw',  label: 'Blauw',       sw1: '#7ec8ff', sw2: '#2f9bff' },
  { id: 'paars',  label: 'Paars',       sw1: '#d3b2ff', sw2: '#9a5bff' },
]

export default function Sidebar({
  open,
  onClose,
  profile,
  onPatch,
  device,
  onDevice,
}) {
  const [vignette, setVignette] = useState(() => {
    try { return parseFloat(localStorage.getItem('hd.vignette') || '0.62') } catch { return 0.62 }
  })
  const [noise, setNoise] = useState(() => {
    try { return parseFloat(localStorage.getItem('hd.noise') || '0.5') } catch { return 0.5 }
  })
  const [illusScale, setIllusScale] = useState(() => {
    try { return parseFloat(localStorage.getItem('hd.illusScale') || '0.9') } catch { return 0.9 }
  })
  const [jointSmoke, setJointSmoke] = useState(() => {
    try { return parseFloat(localStorage.getItem('hd.jointSmoke') || '1') } catch { return 1 }
  })

  const patchVignette = (v) => {
    setVignette(v)
    try { localStorage.setItem('hd.vignette', String(v)) } catch {}
    document.documentElement.style.setProperty('--vignette', String(v))
  }
  const patchNoise = (v) => {
    setNoise(v)
    try { localStorage.setItem('hd.noise', String(v)) } catch {}
    document.documentElement.style.setProperty('--noise', String(v))
  }
  const patchIllusScale = (v) => {
    setIllusScale(v)
    try { localStorage.setItem('hd.illusScale', String(v)) } catch {}
    document.documentElement.style.setProperty('--illus-scale', String(v))
  }
  const patchJointSmoke = (v) => {
    setJointSmoke(v)
    try { localStorage.setItem('hd.jointSmoke', String(v)) } catch {}
    document.documentElement.style.setProperty('--joint-smoke', String(v))
  }

  if (!open) return null

  return (
    <div className="sb-ov" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <aside className="sb">
        <div className="sb-top">
          <h2>Instellingen — {device}</h2>
          <button className="sb-x" onClick={onClose}>✕</button>
        </div>

        <div className="sb-body">
          <h3 className="sb-h3">Dit scherm</h3>

          <label className="sb-row">
            <span>Apparaatprofiel</span>
            <select value={device} onChange={(e) => onDevice(e.target.value)}>
              <option value="tv">TV (groot scherm)</option>
              <option value="ipad">iPad / tablet</option>
              <option value="mobiel">Mobiele telefoon</option>
            </select>
          </label>
          <p className="sb-note">
            Automatisch herkend profiel: <code>{device}</code>. Een groot
            scherm zonder muis/vinger (een echte tv) krijgt <code>tv</code>;
            deze computer/tablet krijgt bediening. Klopt de keuze niet, kies
            hierboven het juiste profiel — dat wordt op dit scherm bewaard.
          </p>

          <h3 className="sb-h3">Grafiek &amp; achtergrond</h3>

          <label className="sb-row">
            <span>Achtergrond</span>
            <select value={profile.background} onChange={(e) => onPatch({ background: e.target.value })}>
              <option value="smoke">Rook (WebGL)</option>
              <option value="particles">Vonken (WebGL)</option>
              <option value="nevel">Neon-nevel (CSS)</option>
              <option value="plain">Egaal zwart</option>
            </select>
          </label>

          <label className="sb-row">
            <span>Rook-snelheid</span>
            <input type="range" min="0" max="2" step="0.1" value={profile.bgSpeed ?? 1}
              onChange={(e) => onPatch({ bgSpeed: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.bgSpeed ?? 1).toFixed(1)}×</span>
          </label>

          <label className="sb-row">
            <span>Rook-intensiteit</span>
            <input type="range" min="0" max="2" step="0.1" value={profile.bgGain ?? 1}
              onChange={(e) => onPatch({ bgGain: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.bgGain ?? 1).toFixed(1)}×</span>
          </label>

          <label className="sb-row">
            <span>Vignet (donkere randen)</span>
            <input type="range" min="0" max="1" step="0.05" value={vignette}
              onChange={(e) => patchVignette(parseFloat(e.target.value))} />
            <span className="sb-val">{vignette.toFixed(2)}</span>
          </label>

          <label className="sb-row">
            <span>Illustratie-grootte</span>
            <input type="range" min="0.5" max="2" step="0.1" value={illusScale}
              onChange={(e) => patchIllusScale(parseFloat(e.target.value))} />
            <span className="sb-val">{illusScale.toFixed(1)}×</span>
          </label>

          <label className="sb-row">
            <span>Joint-rook intensiteit</span>
            <input type="range" min="0" max="3" step="0.1" value={jointSmoke}
              onChange={(e) => patchJointSmoke(parseFloat(e.target.value))} />
            <span className="sb-val">{jointSmoke.toFixed(1)}×</span>
          </label>

          <label className="sb-row">
            <span>Noise (filmkorrel)</span>
            <input type="range" min="0" max="0.5" step="0.01" value={noise}
              onChange={(e) => patchNoise(parseFloat(e.target.value))} />
            <span className="sb-val">{noise.toFixed(2)}</span>
          </label>

          <label className="sb-row">
            <span>Thema</span>
            <select value={profile.theme || 'dark'} onChange={(e) => onPatch({ theme: e.target.value })}>
              <option value="dark">Standaard (neon)</option>
              <option value="kerst">Kerst (slingers + lampjes)</option>
            </select>
          </label>

          <label className="sb-row">
            <span>Kerst-gewicht</span>
            <input type="range" min="0.5" max="2.5" step="0.1" value={profile.xmasWeight ?? 1}
              onChange={(e) => onPatch({ xmasWeight: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.xmasWeight ?? 1).toFixed(1)}×</span>
          </label>

          <h3 className="sb-h3">Kleur</h3>

          <label className="sb-row">
            <span>Kleurtint (hue)</span>
            <input type="range" min="-180" max="180" step="1" value={profile.hueShift ?? 0}
              onChange={(e) => onPatch({ hueShift: parseInt(e.target.value, 10) || 0 })} />
            <span className="sb-val">{profile.hueShift ?? 0}°</span>
          </label>

          <label className="sb-row">
            <span>Verzadiging</span>
            <input type="range" min="0" max="2.5" step="0.05" value={profile.saturation ?? 1}
              onChange={(e) => onPatch({ saturation: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.saturation ?? 1).toFixed(2)}×</span>
          </label>

          <h3 className="sb-h3">Wolken (WebGL)</h3>

          <label className="sb-row">
            <span>Wolkenlaag</span>
            <select value={profile.clouds || 'off'} onChange={(e) => onPatch({ clouds: e.target.value })}>
              <option value="off">Uit</option>
              <option value="band">Strook onderaan</option>
              <option value="full">Hele achtergrond</option>
            </select>
          </label>

          <label className="sb-row">
            <span>Wolksnelheid</span>
            <input type="range" min="0" max="3" step="0.1" value={profile.cloudSpeed ?? 1}
              onChange={(e) => onPatch({ cloudSpeed: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.cloudSpeed ?? 1).toFixed(1)}×</span>
          </label>

          <label className="sb-row">
            <span>Wolkdichtheid</span>
            <input type="range" min="0" max="2" step="0.1" value={profile.cloudDensity ?? 1}
              onChange={(e) => onPatch({ cloudDensity: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.cloudDensity ?? 1).toFixed(1)}×</span>
          </label>

          <label className="sb-row">
            <span>Wolkkleur</span>
            <input type="color" value={profile.cloudTint || '#8fe07a'}
              onChange={(e) => onPatch({ cloudTint: e.target.value })} />
          </label>

          <h3 className="sb-h3">Prestaties</h3>

          <label className="sb-row">
            <span>Effecten</span>
            <select value={profile.perfMode || 'balanced'}
              onChange={(e) => onPatch({ perfMode: e.target.value })}>
              <option value="full">Vol — alles op volle kwaliteit</option>
              <option value="balanced">Gebalanceerd — vlot (standaard)</option>
              <option value="light">Licht — trage tv/tablet</option>
            </select>
          </label>
          <p className="sb-note">
            Bepaalt resolutie en framerate van de rook, de glaspanelen en de
            korrel. Het menu zelf (tekst, prijzen) blijft altijd even scherp.
            <code>Licht</code> zet ook de zware blur-lagen uit — kies dat op een
            tv of tablet die hapert.
          </p>

          <h3 className="sb-h3">QR-code</h3>

          <label className="sb-row">
            <span>Grootte</span>
            <input type="range" min="0.6" max="2.2" step="0.05"
              value={(typeof profile.qrScale === 'number' && profile.qrScale > 0) ? profile.qrScale : 1}
              onChange={(e) => onPatch({ qrScale: parseFloat(e.target.value) })} />
            <span className="sb-val">{((typeof profile.qrScale === 'number' && profile.qrScale > 0)
              ? profile.qrScale : 1).toFixed(2)}×</span>
          </label>

          <label className="sb-row">
            <span>Titel boven de QR</span>
            <input type="text" value={profile.qrTitle || ''}
              placeholder="bv. Scan &amp; review on Google"
              onChange={(e) => onPatch({ qrTitle: e.target.value })} />
          </label>
          <p className="sb-note">
            Leeg titelveld = geen titel boven de code. De tekst eronder komt uit
            het menu-bestand (<code>illustrations.qrText</code>). Grootte en titel
            gelden per apparaat.
          </p>

          <h3 className="sb-h3">Layout &amp; tekst</h3>

          <label className="sb-row">
            <span>Layout</span>
            <select value={profile.layout} onChange={(e) => onPatch({ layout: e.target.value })}>
              <option value="auto">Automatisch</option>
              <option value="poster">Poster (liggend)</option>
              <option value="portrait">Portret</option>
            </select>
          </label>

          <label className="sb-row">
            <span>Tekstgrootte</span>
            <input type="range" min="0.5" max="1.5" step="0.05" value={profile.textScale ?? 1}
              onChange={(e) => onPatch({ textScale: parseFloat(e.target.value) })} />
            <span className="sb-val">{(profile.textScale ?? 1).toFixed(2)}×</span>
          </label>

          <label className="sb-row">
            <span>Footer-grootte</span>
            <input type="range" min="0.6" max="1.3" step="0.05"
              value={(typeof profile.footerTextScale === 'number' && profile.footerTextScale > 0)
                ? profile.footerTextScale : 1}
              onChange={(e) => onPatch({ footerTextScale: parseFloat(e.target.value) })} />
            <span className="sb-val">{((typeof profile.footerTextScale === 'number' && profile.footerTextScale > 0)
              ? profile.footerTextScale : 1).toFixed(2)}×</span>
          </label>
          <p className="sb-note">
            De footer onderaan heeft een <b>eigen</b> schaal, los van de
            tekstgrootte hierboven: die kun je dus groot zetten voor de kaart
            terwijl de footer klein blijft.
          </p>

          <label className="sb-row">
            <span>Lettertype</span>
            <select value={profile.fontFamily || 'Poppins'} onChange={(e) => onPatch({ fontFamily: e.target.value })}>
              {FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </label>

          <label className="sb-row sb-check">
            <input type="checkbox" checked={profile.showIllustration !== false}
              onChange={(e) => onPatch({ showIllustration: e.target.checked })} />
            <span>Illustraties tonen</span>
          </label>

          <label className="sb-row sb-check">
            <input type="checkbox" checked={profile.showProductInfo !== false}
              onChange={(e) => onPatch({ showProductInfo: e.target.checked })} />
            <span>Productinfo bij klikken</span>
          </label>
          <p className="sb-note">
            Tik op een regel van de menukaart voor een korte uitleg: genetica,
            sterkte, effecten en smaak. Tv's: uit, tablet/telefoon: aan.
          </p>

          <label className="sb-row sb-check">
            <input type="checkbox" checked={profile.liquidGlass !== false}
              onChange={(e) => onPatch({ liquidGlass: e.target.checked })} />
            <span>Liquid-glass panelen</span>
          </label>

          <label className="sb-row sb-check">
            <input type="checkbox" checked={profile.showMenuButton !== false}
              onChange={(e) => onPatch({ showMenuButton: e.target.checked })} />
            <span>Wissel-knop rechtsonder tonen</span>
          </label>
          <p className="sb-note">
            Grote knop <code>Show drinks menu</code> rechtsonder. Tv's: uit
            (bediening via de verborgen balk), tablet/telefoon: aan.
          </p>
          {profile.showMenuButton !== false && (
            <>
              <label className="sb-row">
                <span>Eigen tekst</span>
                <input type="text" value={profile.menuButtonLabel || ''}
                  placeholder="Show drinks menu"
                  onChange={(e) => onPatch({ menuButtonLabel: e.target.value })} />
              </label>
              <div className="sb-row">
                <span>Kleur</span>
                <div className="sb-swatches">
                  {SMB_SWATCHES.map((s) => (
                    <button key={s.id} type="button" title={s.label} aria-label={s.label}
                      className={`sb-swatch${(profile.menuButtonColor || 'neon') === s.id ? ' on' : ''}`}
                      style={{ background: `linear-gradient(160deg, ${s.sw1}, ${s.sw2})` }}
                      onClick={() => onPatch({ menuButtonColor: s.id })} />
                  ))}
                </div>
              </div>
              <label className="sb-row">
                <span>Grootte</span>
                <input type="range" min="0.7" max="1.6" step="0.05"
                  value={(typeof profile.menuButtonSize === 'number' && profile.menuButtonSize > 0)
                    ? profile.menuButtonSize : 1}
                  onChange={(e) => onPatch({ menuButtonSize: parseFloat(e.target.value) })} />
                <span className="sb-val">{(typeof profile.menuButtonSize === 'number' && profile.menuButtonSize > 0
                  ? profile.menuButtonSize : 1).toFixed(2)}×</span>
              </label>
              <p className="sb-note">
                Leeg tekstveld = automatisch: wisselen tussen{' '}
                <code>Show drinks menu</code> en <code>Show weed menu</code>.
                Tekst, kleur en grootte gelden per apparaat.
              </p>
            </>
          )}

          <label className="sb-row">
            <span>Auto-wissel (seconden, 0 = uit)</span>
            <input type="number" min="0" value={profile.rotationSeconds ?? 0}
              onChange={(e) => onPatch({ rotationSeconds: parseInt(e.target.value, 10) || 0 })} />
          </label>
        </div>

        <div className="sb-foot">
          <button className="sb-reset" onClick={() => {
            try { localStorage.removeItem('hd.overrides.v1'); } catch {}
            window.location.reload()
          }}>Profiel herstellen</button>
        </div>
      </aside>
    </div>
  )
}