// ============================================================
// Menu Maker — visuele editor voor menu.json.
// Alles wat je hier wijzigt is direct zichtbaar op de kaart
// erachter. "Opslaan" schrijft via POST /api/menu naar
// public/menu.json (dev- en preview-server); op een server zonder
// die API (file://, USB-stick) gebruik je Export/Import.
// Toets M opent/sluit dit paneel.
// ============================================================

import { useRef, useState } from 'react'
import { loadConfig, normalizeMenu, saveLocalMenu, clearLocalMenu } from '../config.js'

const DOTS = [
  ['', '— geen —'],
  ['g', '● groen'],
  ['o', '● oranje'],
  ['r', '● rood'],
]

const COLORS = [
  ['grn', 'groen'],
  ['org', 'oranje'],
  ['red', 'rood'],
]

const move = (arr, i, dir) => {
  const j = i + dir
  if (j < 0 || j >= arr.length) return
  const t = arr[i]
  arr[i] = arr[j]
  arr[j] = t
}

export default function MenuMaker({ cfg, setCfg, cardIdx, onSelectCard, onClose, initialTab }) {
  const [tab, setTab] = useState(initialTab || 'cards') // cards | legend | footer | settings
  const [mCard, setMCard] = useState(Math.min(cardIdx, cfg.cards.length - 1))
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [drag, setDrag] = useState(null) // { kind: 'section'|'item', si, ii? }
  const [dragOver, setDragOver] = useState(null) // { kind, si, ii? }
  const fileRef = useRef(null)

  // Wijziging toepassen op een diepe kopie — de kaart erachter
  // updatet meteen mee (live preview).
  const patch = (fn) => {
    setCfg((c) => {
      const n = structuredClone(c)
      fn(n)
      return n
    })
    setDirty(true)
    setStatus('')
  }

  const pickCard = (i) => {
    setMCard(i)
    onSelectCard(i)
  }

  // ---------- acties ----------
  // Twee opslagdoelen:
  //  1. /api/menu — werkt op de dev-/preview-server (schrijft menu.json)
  //  2. localStorage — voor een statische host zoals Vercel, waar de API
  //     niet bestaat. De app laadt die laag bij het opstarten vóór menu.json.
  const save = async () => {
    setBusy(true)
    setStatus('Opslaan…')
    const keepLocal = saveLocalMenu(cfg)
    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cfg, null, 2),
      })
      const r = await res.json().catch(() => ({}))
      if (!res.ok || r.ok === false) throw new Error(r.error || `HTTP ${res.status}`)
      setDirty(false)
      setStatus(`Opgeslagen ✓ menu.json · ${new Date().toLocaleTimeString()}`)
    } catch (e) {
      setDirty(false)
      setStatus(
        keepLocal
          ? `Bewaard in deze browser ✓ (${new Date().toLocaleTimeString()}) — deze server schrijft niet naar schijf. Gebruik Export om menu.json in de repo bij te werken.`
          : `Opslaan mislukt (${e.message}). Gebruik Export.`,
      )
    } finally {
      setBusy(false)
    }
  }

  const exportFile = () => {
    const blob = new Blob([JSON.stringify(cfg, null, 2) + '\n'], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'menu.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    setStatus('menu.json gedownload ✓ — vervang er public/menu.json mee voor offline-gebruik.')
  }

  const importFile = async (f) => {
    try {
      const j = normalizeMenu(JSON.parse(await f.text()))
      setCfg(j)
      setMCard(0)
      onSelectCard(0)
      setDirty(true)
      setStatus(`Importeerd "${f.name}" ✓ — nog niet opgeslagen.`)
    } catch (e) {
      setStatus(`Import mislukt: ${e.message}`)
    }
  }

  const reload = async () => {
    try {
      // "Herlaad" gooit de lokale bewerkingen weg en leest weer van schijf —
      // anders blijft een oude localStorage-laag boven menu.json hangen.
      clearLocalMenu()
      const c = await loadConfig()
      setCfg(c)
      setMCard((i) => Math.min(i, c.cards.length - 1))
      setDirty(false)
      setStatus('Herlaad van menu.json ✓ — lokale bewerkingen gewist')
    } catch (e) {
      setStatus(`Herladen mislukt: ${e.message}`)
    }
  }

  // ---------- kaart-bewerking ----------
  const card = cfg.cards[mCard] || cfg.cards[0]
  const setC = (field, val) => patch((n) => { n.cards[mCard][field] = val })
  const setSec = (si, field, val) => patch((n) => { n.cards[mCard].sections[si][field] = val })
  const setItem = (si, ii, field, val) => patch((n) => { n.cards[mCard].sections[si].items[ii][field] = val })

  const addCard = () => {
    patch((n) => {
      n.cards.push({
        id: 'kaart-' + Date.now().toString(36),
        label: 'Nieuwe kaart',
        type: 'weed',
        legend: false,
        sections: [{ name: 'NIEUWE SECTIE', unit: '', col: 1, weights: [], items: [] }],
      })
    })
    pickCard(cfg.cards.length)
  }

  const delCard = (i) => {
    if (cfg.cards.length <= 1) return
    if (!window.confirm(`Kaart “${cfg.cards[i].label}” verwijderen?`)) return
    patch((n) => n.cards.splice(i, 1))
    pickCard(Math.max(0, i - 1))
  }

  const addSection = () => patch((n) => {
    n.cards[mCard].sections.push({ name: 'NIEUWE SECTIE', unit: '', col: 1, weights: [], items: [] })
  })

  // Gramkolommen per sectie: [1, 2, 5] toont 1G, 2G en 5G naast elkaar.
  // Leeg = één prijs per regel. Rekenen gebeurt zonder korting (prijs × gram).
  const toggleWeight = (si, w) => {
    const cur = (card.sections[si].weights || []).map(Number)
    const has = cur.includes(w)
    const next = (has ? cur.filter((x) => x !== w) : [...cur, w]).sort((a, b) => a - b)
    setSec(si, 'weights', next)
  }

  const priceExample = (s) => {
    const it = (s.items || []).find((i) => i.name && !i.group && parseFloat(String(i.price).replace(',', '.')) > 0)
    if (!it) return ''
    const base = parseFloat(String(it.price).replace(',', '.'))
    return (s.weights || [])
      .map((w) => `${w}G ${(base * w).toFixed(2)}`)
      .join(' · ')
  }

  const delSection = (si) => {
    if (!window.confirm(`Sectie “${card.sections[si].name}” verwijderen?`)) return
    patch((n) => n.cards[mCard].sections.splice(si, 1))
  }

  const addItem = (si) => patch((n) => {
    n.cards[mCard].sections[si].items.push({ name: '', price: '', dot: '', sub: '', trophy: false, flag: '', group: false })
  })

  // ---------- paneel ----------
  return (
    <div
      className="mk-ov"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="mk" role="dialog" aria-label="Menu Maker">
        <div className="mk-top">
          <h2>
            Menu Maker {dirty && <span className="mk-dirty" title="Niet opgeslagen wijzigingen">●</span>}
          </h2>
          <div className="mk-tabs">
            {[
              ['cards', 'Kaarten'],
              ['legend', 'Legenda'],
              ['footer', 'Onderkant'],
              ['settings', 'Instellingen'],
            ].map(([id, label]) => (
              <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
          <button className="mk-x" onClick={onClose} title="Sluiten (Esc)">
            ✕
          </button>
        </div>

        <div className="mk-body">
          {tab === 'cards' && (
            <>
              <div className="mk-cardtabs">
                {cfg.cards.map((c, i) => (
                  <button key={c.id} className={i === mCard ? 'on' : ''} onClick={() => pickCard(i)}>
                    {c.label || c.id}
                  </button>
                ))}
                <button className="mk-new" onClick={addCard}>
                  + kaart
                </button>
              </div>

              <div className="mk-row2">
                <label className="mk-f">
                  <span className="mk-lbl">Kaartnaam</span>
                  <input value={card.label} onChange={(e) => setC('label', e.target.value)} />
                </label>
                <label className="mk-f">
                  <span className="mk-lbl">Type</span>
                  <select value={card.type} onChange={(e) => setC('type', e.target.value)}>
                    <option value="weed">Wiet / hasj (menukaart)</option>
                    <option value="drinks">Dranken (drankenkaart)</option>
                  </select>
                </label>
                <label className="mk-f">
                  <span className="mk-lbl">Header-layout</span>
                  <select value={card.headerLayout || 'default'} onChange={(e) => setC('headerLayout', e.target.value)}>
                    <option value="default">Standaard (logo links)</option>
                    <option value="centered">Gecentreerd (logo midden, QR links, footer rechts)</option>
                  </select>
                </label>
                <label className="mk-f mk-check">
                  <input
                    type="checkbox"
                    checked={card.legend}
                    onChange={(e) => setC('legend', e.target.checked)}
                  />
                  <span className="mk-lbl">Legenda tonen (Sativa/Indica/Hybrid)</span>
                </label>
                <label className="mk-f mk-check">
                  <input
                    type="checkbox"
                    checked={!!cfg.illustrations[card.type === 'drinks' ? 'drinks' : 'weed']}
                    disabled
                  />
                  <span className="mk-lbl">Illustratie: zie Instellingen</span>
                </label>
              </div>

              {/* ---------- kolombreedtes (poster-layout) ---------- */}
              <div className="mk-sec">
                <div className="mk-sech">
                  <span className="mk-lbl">Kolombreedtes</span>
                  <button
                    className="mk-add"
                    onClick={() => patch((n) => { n.cards[mCard].colWidths = [1, 1, 1] })}
                    title="Alle kolommen weer even breed"
                  >
                    ↻ gelijk
                  </button>
                </div>
                {(card.colWidths || [1, 1, 1]).map((w, ci) => (
                  <label className="mk-f" key={ci} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <span className="mk-lbl" style={{ width: 56 }}>Kolom {ci + 1}</span>
                    <input
                      type="range"
                      min="0.4"
                      max="2.4"
                      step="0.1"
                      value={w}
                      style={{ flex: 1 }}
                      onChange={(e) => patch((n) => {
                        const arr = n.cards[mCard].colWidths || [1, 1, 1]
                        arr[ci] = parseFloat(e.target.value)
                        n.cards[mCard].colWidths = arr
                      })}
                    />
                    <span className="mk-lbl" style={{ width: 40, textAlign: 'right' }}>
                      {(w * 100).toFixed(0)}%
                    </span>
                  </label>
                ))}
                <p className="mk-tip">
                  Sleep om een kolom breder of smaller te maken. De verhouding wordt
                  automatisch herschaald; geldt alleen voor de poster-layout.
                </p>
              </div>

              {card.sections.map((s, si) => (
                <div
                  className={'mk-sec' + (drag && drag.kind === 'section' && drag.si === si ? ' dragging' : '') + (dragOver && dragOver.kind === 'section' && dragOver.si === si ? ' drag-over' : '')}
                  key={si}
                  draggable
                  onDragStart={() => setDrag({ kind: 'section', si })}
                  onDragOver={(e) => { e.preventDefault(); if (drag?.kind === 'section' && drag.si !== si) setDragOver({ kind: 'section', si }) }}
                  onDrop={() => {
                    if (drag?.kind === 'section' && drag.si !== si) {
                      patch((n) => {
                        const arr = n.cards[mCard].sections
                        const [moved] = arr.splice(drag.si, 1)
                        arr.splice(si, 0, moved)
                      })
                    }
                    setDrag(null); setDragOver(null)
                  }}
                  onDragEnd={() => { setDrag(null); setDragOver(null) }}
                >
                  <div className="mk-sech">
                    <span className="mk-lbl">Sectie</span>
                    <input
                      className="mk-secname"
                      value={s.name}
                      onChange={(e) => setSec(si, 'name', e.target.value.toUpperCase())}
                      title="Sectienaam (grote letters op de kaart)"
                    />
                    <input
                      value={s.unit}
                      placeholder="eenheid, bv. 1.0 GR"
                      onChange={(e) => setSec(si, 'unit', e.target.value.toUpperCase())}
                      title="Eenheid, bv. 1.0 GR"
                    />
                    <select
                      value={s.col}
                      onChange={(e) => setSec(si, 'col', parseInt(e.target.value, 10))}
                      title="Kolom in de poster-layout"
                    >
                      <option value={1}>kolom 1</option>
                      <option value={2}>kolom 2</option>
                      <option value={3}>kolom 3</option>
                    </select>
                    <input
                      type="number"
                      min="0.7"
                      max="1.6"
                      step="0.05"
                      value={s.fontSize ?? 1}
                      onChange={(e) => setSec(si, 'fontSize', parseFloat(e.target.value) || 1)}
                      title="Tekstgrootte van deze sectie (multiplier)"
                      style={{ width: 58 }}
                    />
                    <button className="mk-del" onClick={() => delSection(si)} title="Sectie verwijderen">
                      🗑
                    </button>
                  </div>

                  <div className="mk-sech">
                    <span className="mk-lbl">Gramkolommen</span>
                    {[1, 2, 3, 5].map((w) => (
                      <button
                        key={w}
                        className={'mk-chip' + ((s.weights || []).includes(w) ? ' on' : '')}
                        onClick={() => toggleWeight(si, w)}
                        title={`${w} gram naast de prijs zetten (prijs × ${w}, zonder korting)`}
                      >
                        {w}G
                      </button>
                    ))}
                    <span className="mk-tip" style={{ margin: 0 }}>
                      {priceExample(s)
                        ? `voorbeeld: ${priceExample(s)}`
                        : 'alleen 1G = gewone prijslijst'}
                    </span>
                  </div>

                  <div className="mk-items">
                    {s.items.map((it, ii) => (
                      <div
                        className={'mk-item' + (it.group ? ' grp' : '') + (drag && drag.kind === 'item' && drag.si === si && drag.ii === ii ? ' dragging' : '') + (dragOver && dragOver.kind === 'item' && dragOver.si === si && dragOver.ii === ii ? ' drag-over' : '')}
                        key={ii}
                        draggable
                        onDragStart={() => setDrag({ kind: 'item', si, ii })}
                        onDragOver={(e) => { e.preventDefault(); if (drag?.kind === 'item' && drag.si === si && drag.ii !== ii) setDragOver({ kind: 'item', si, ii }) }}
                        onDrop={() => {
                          if (drag?.kind === 'item' && drag.si === si && drag.ii !== ii) {
                            patch((n) => {
                              const arr = n.cards[mCard].sections[si].items
                              const [moved] = arr.splice(drag.ii, 1)
                              arr.splice(ii, 0, moved)
                            })
                          }
                          setDrag(null); setDragOver(null)
                        }}
                        onDragEnd={() => { setDrag(null); setDragOver(null) }}
                      >
                        <select
                          value={it.dot}
                          disabled={it.group}
                          onChange={(e) => setItem(si, ii, 'dot', e.target.value)}
                          title="Kleurstipje"
                        >
                          {DOTS.map(([v, l]) => (
                            <option key={v} value={v}>{l}</option>
                          ))}
                        </select>
                        <input
                          value={it.name}
                          placeholder="Naam"
                          onChange={(e) => setItem(si, ii, 'name', e.target.value.toUpperCase())}
                        />
                        <input
                          value={it.sub}
                          placeholder="subtekst"
                          onChange={(e) => setItem(si, ii, 'sub', e.target.value.toUpperCase())}
                          title="Optionele subtekst, bv. (LEMON/PEACH/GREEN)"
                        />
                        <input
                          value={it.price}
                          placeholder="prijs"
                          inputMode="decimal"
                          disabled={it.group}
                          onChange={(e) => setItem(si, ii, 'price', e.target.value)}
                          title="Prijs (tekst, bv. 8.50)"
                        />
                        <button
                          className={'mk-tog' + (it.trophy ? ' on' : '')}
                          onClick={() => setItem(si, ii, 'trophy', !it.trophy)}
                          title="🏆 beste keuze"
                        >
                          🏆
                        </button>
                        <select
                          value={it.flag}
                          disabled={it.group}
                          onChange={(e) => setItem(si, ii, 'flag', e.target.value)}
                          title="Vlaggetje"
                        >
                          <option value="">— geen —</option>
                          <option value="us">🇺🇸 VS</option>
                        </select>
                        <button
                          className={'mk-tog' + (it.group ? ' on' : '')}
                          onClick={() => setItem(si, ii, 'group', !it.group)}
                          title="Koptekst-regel (geen prijs)"
                        >
                          K
                        </button>
                        <div className="mk-acts">
                          <button onClick={() => patch((n) => move(n.cards[mCard].sections[si].items, ii, -1))} title="Omhoog">▲</button>
                          <button onClick={() => patch((n) => move(n.cards[mCard].sections[si].items, ii, 1))} title="Omlaag">▼</button>
                          <button onClick={() => patch((n) => n.cards[mCard].sections[si].items.splice(ii, 1))} title="Verwijderen">✕</button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button className="mk-add" onClick={() => addItem(si)}>
                    + item
                  </button>
                </div>
              ))}

              <button className="mk-add big" onClick={addSection}>
                + sectie toevoegen
              </button>

              {cfg.cards.length > 1 && (
                <button className="mk-danger" onClick={() => delCard(mCard)}>
                  🗑 Kaart “{card.label}” verwijderen
                </button>
              )}
            </>
          )}

          {tab === 'legend' && (
            <>
              {cfg.legend.strains.map((st, i) => (
                <div className="mk-sec" key={i}>
                  <div className="mk-sech">
                    <span className="mk-lbl">Soort</span>
                    <input
                      value={st.name}
                      placeholder="Naam, bv. Sativa"
                      onChange={(e) => patch((n) => { n.legend.strains[i].name = e.target.value })}
                    />
                    <select
                      value={st.color}
                      onChange={(e) => patch((n) => { n.legend.strains[i].color = e.target.value })}
                      title="Kleur van het stipje"
                    >
                      {COLORS.map(([v, l]) => (
                        <option key={v} value={v}>{l}</option>
                      ))}
                    </select>
                    <button className="mk-del" onClick={() => patch((n) => n.legend.strains.splice(i, 1))} title="Verwijderen">
                      🗑
                    </button>
                  </div>
                  <input
                    className="mk-wide"
                    value={st.text}
                    placeholder="Beschrijving, bv. Uplifting, energizing…"
                    onChange={(e) => patch((n) => { n.legend.strains[i].text = e.target.value })}
                  />
                </div>
              ))}
              <button className="mk-add" onClick={() => patch((n) => n.legend.strains.push({ name: 'NIEUW', color: 'grn', text: '' }))}>
                + soort toevoegen
              </button>

              <label className="mk-f">
                <span className="mk-lbl">Tekst onder de legenda (“Only pure joints…”)</span>
                <input
                  value={cfg.legend.note}
                  onChange={(e) => patch((n) => { n.legend.note = e.target.value })}
                />
              </label>
            </>
          )}

          {tab === 'footer' && (
            <>
              <div className="mk-row2" style={{ alignItems: 'center' }}>
                <span className="mk-lbl" style={{ alignSelf: 'center' }}>
                  {card.footer !== undefined
                    ? `Eigen footer — ${card.label} (geldt alleen voor deze kaart)`
                    : `Centrale footer (geldt voor alle kaarten zonder eigen footer)`}
                </span>
                {card.footer !== undefined ? (
                  <button
                    className="mk-danger"
                    onClick={() => patch((n) => { delete n.cards[mCard].footer })}
                  >
                    ↻ Terug naar centrale footer
                  </button>
                ) : (
                  <button
                    className="mk-add"
                    onClick={() =>
                      patch((n) => {
                        n.cards[mCard].footer = structuredClone(n.footer || { socials: [] })
                      })
                    }
                  >
                    + Eigen footer maken
                  </button>
                )}
              </div>

              {card.footer !== undefined && (
                <>
                  {card.footer.socials.map((so, i) => (
                    <div className="mk-sec" key={i}>
                      <div className="mk-sech">
                        <span className="mk-lbl">Regel</span>
                        <select
                          value={so.icon}
                          onChange={(e) =>
                            patch((n) => {
                              const c = n.cards[mCard]
                              if (!('footer' in c)) c.footer = structuredClone(n.footer || { socials: [] })
                              c.footer.socials[i].icon = e.target.value
                            })
                          }
                          title="Icoon"
                        >
                          <option value="instagram">📷 Instagram</option>
                          <option value="mail">✉️ E-mail</option>
                        </select>
                        <input
                          value={so.l1}
                          placeholder="FOLLOW US"
                          onChange={(e) =>
                            patch((n) => {
                              const c = n.cards[mCard]
                              if (!('footer' in c)) c.footer = structuredClone(n.footer || { socials: [] })
                              c.footer.socials[i].l1 = e.target.value.toUpperCase()
                            })
                          }
                        />
                        <input
                          value={so.l2}
                          placeholder="@HAPPYDAYSAMSTERDAM"
                          onChange={(e) =>
                            patch((n) => {
                              const c = n.cards[mCard]
                              if (!('footer' in c)) c.footer = structuredClone(n.footer || { socials: [] })
                              c.footer.socials[i].l2 = e.target.value.toUpperCase()
                            })
                          }
                        />
                        <button
                          className="mk-del"
                          onClick={() =>
                            patch((n) => {
                              const c = n.cards[mCard]
                              if (!('footer' in c)) c.footer = structuredClone(n.footer || { socials: [] })
                              c.footer.socials.splice(i, 1)
                            })
                          }
                          title="Verwijderen"
                        >
                          🗑
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    className="mk-add"
                    onClick={() =>
                      patch((n) => {
                        const c = n.cards[mCard]
                        if (!('footer' in c)) c.footer = structuredClone(n.footer || { socials: [] })
                        c.footer.socials.push({ icon: 'instagram', l1: '', l2: '' })
                      })
                    }
                  >
                    + regel toevoegen
                  </button>
                  <p className="mk-tip">
                    Lijst leegmaken = geen footer op deze kaart (verbergt de balk volledig).
                  </p>
                </>
              )}
              {card.footer === undefined && (
                <>
                  {cfg.footer.socials.map((so, i) => (
                    <div className="mk-sec" key={i}>
                      <div className="mk-sech">
                        <span className="mk-lbl">Regel</span>
                        <select
                          value={so.icon}
                          onChange={(e) => patch((n) => { n.footer.socials[i].icon = e.target.value })}
                          title="Icoon"
                        >
                          <option value="instagram">📷 Instagram</option>
                          <option value="mail">✉️ E-mail</option>
                        </select>
                        <input
                          value={so.l1}
                          placeholder="FOLLOW US"
                          onChange={(e) => patch((n) => { n.footer.socials[i].l1 = e.target.value.toUpperCase() })}
                        />
                        <input
                          value={so.l2}
                          placeholder="@HAPPYDAYSAMSTERDAM"
                          onChange={(e) => patch((n) => { n.footer.socials[i].l2 = e.target.value.toUpperCase() })}
                        />
                        <button className="mk-del" onClick={() => patch((n) => n.footer.socials.splice(i, 1))} title="Verwijderen">
                          🗑
                        </button>
                      </div>
                    </div>
                  ))}
                  <button className="mk-add" onClick={() => patch((n) => n.footer.socials.push({ icon: 'instagram', l1: '', l2: '' }))}>
                    + regel toevoegen
                  </button>
                  <p className="mk-tip">
                    Dit is de centrale footer: geldt voor alle kaarten zonder eigen footer. De
                    rechterrand lijnt uit op de kolomscheiding van de kaart.
                  </p>
                </>
              )}
            </>
          )}

          {tab === 'settings' && (
            <>
              <h3 className="mk-h3">Illustraties (afbeeldingen per kaarttype)</h3>
              <div className="mk-row2">
                <label className="mk-f">
                  <span className="mk-lbl">Bestand — menukaart (wiet)</span>
                  <input
                    value={cfg.illustrations.weed}
                    placeholder="bv. hand-joint.png (in public/)"
                    onChange={(e) => patch((n) => { n.illustrations.weed = e.target.value.trim() })}
                  />
                </label>
                <label className="mk-f">
                  <span className="mk-lbl">Bestand — drankenkaart</span>
                  <input
                    value={cfg.illustrations.drinks}
                    placeholder="leeg = geen illustratie"
                    onChange={(e) => patch((n) => { n.illustrations.drinks = e.target.value.trim() })}
                  />
                </label>
                <label className="mk-f">
                  <span className="mk-lbl">QR-code (review)</span>
                  <input
                    value={cfg.illustrations.qr || ''}
                    placeholder="bv. qr-review.png (in public/)"
                    onChange={(e) => patch((n) => { n.illustrations.qr = e.target.value.trim() })}
                  />
                </label>
                <label className="mk-f">
                  <span className="mk-lbl">QR-tekst (onder de code)</span>
                  <input
                    value={cfg.illustrations.qrText || ''}
                    placeholder="bv. SHARE YOUR EXPERIENCE"
                    onChange={(e) => patch((n) => { n.illustrations.qrText = e.target.value })}
                  />
                </label>
              </div>

              <h3 className="mk-h3">Apparaatprofielen</h3>
              {Object.values(cfg.profiles).map((p) => (
                <div className="mk-profile" key={p.id}>
                  <h4>
                    {p.id === 'tv' ? '🖥 TV (groot scherm)' : p.id === 'ipad' ? '💻 iPad / tablet' : p.id === 'mobiel' ? '📱 Mobiele telefoon' : p.id}
                  </h4>
                  <div className="mk-row2">
                    <label className="mk-f">
                      <span className="mk-lbl">Rotatie (seconden, 0 = uit)</span>
                      <input
                        type="number"
                        min="0"
                        value={p.rotationSeconds}
                        onChange={(e) => patch((n) => { n.profiles[p.id].rotationSeconds = parseInt(e.target.value, 10) || 0 })}
                      />
                    </label>
                    <label className="mk-f">
                      <span className="mk-lbl">Achtergrond</span>
                      <select
                        value={p.background}
                        onChange={(e) => patch((n) => { n.profiles[p.id].background = e.target.value })}
                      >
                        <option value="smoke">Rook (WebGL)</option>
                        <option value="particles">Vonken (WebGL)</option>
                        <option value="nevel">Neon-nevel (CSS)</option>
                        <option value="plain">Egaal zwart</option>
                      </select>
                    </label>
                    <label className="mk-f">
                      <span className="mk-lbl">Achtergrondsnelheid</span>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={p.bgSpeed}
                        onChange={(e) => patch((n) => { n.profiles[p.id].bgSpeed = parseFloat(e.target.value) || 0 })}
                      />
                    </label>
                    <label className="mk-f">
                      <span className="mk-lbl">Tekstgrootte</span>
                      <input
                        type="number"
                        min="0.5"
                        step="0.05"
                        value={p.textScale}
                        onChange={(e) => patch((n) => { n.profiles[p.id].textScale = parseFloat(e.target.value) || 1 })}
                      />
                    </label>
                    <label className="mk-f">
                      <span className="mk-lbl">Lettertype</span>
                      <select
                        value={p.fontFamily || 'Poppins'}
                        onChange={(e) => patch((n) => { n.profiles[p.id].fontFamily = e.target.value })}
                      >
                        <option value="Poppins">Poppins</option>
                        <option value="monospace">Monospace</option>
                        <option value="serif">Serif</option>
                        <option value="sans-serif">Sans-serif</option>
                        <option value="cursive">Cursive</option>
                      </select>
                    </label>
                    <label className="mk-f">
                      <span className="mk-lbl">Layout</span>
                      <select
                        value={p.layout}
                        onChange={(e) => patch((n) => { n.profiles[p.id].layout = e.target.value })}
                      >
                        <option value="auto">Automatisch</option>
                        <option value="poster">Poster (liggend)</option>
                        <option value="portrait">Portret</option>
                      </select>
                    </label>
                    <label className="mk-f mk-check">
                      <input
                        type="checkbox"
                        checked={p.showIllustration}
                        onChange={(e) => patch((n) => { n.profiles[p.id].showIllustration = e.target.checked })}
                      />
                      <span className="mk-lbl">Illustraties tonen</span>
                    </label>
                  </div>
                </div>
              ))}
              <p className="mk-tip">
                Tip: instellingen die je in het ⚙-paneel per apparaat wijzigt, staan bovenop dit
                profiel (localStorage). “Profiel herstellen” in dat paneel zet ze terug.
              </p>
            </>
          )}
        </div>

        <div className="mk-foot">
          <button className="primary" onClick={save} disabled={busy}>
            💾 Opslaan
          </button>
          <button onClick={exportFile}>⤓ Export</button>
          <button onClick={() => fileRef.current?.click()}>⤒ Import</button>
          <button onClick={reload} title="Wijzigingen weggooien en opnieuw laden vanaf schijf">
            ↻ Herlaad
          </button>
          <span className="st">{status || (dirty ? 'Niet opgeslagen wijzigingen…' : 'Alles opgeslagen')}</span>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) importFile(f)
              e.target.value = ''
            }}
          />
        </div>
      </div>
    </div>
  )
}
