// Menu-board: secties en itemregels, georganiseerd naar layout
// poster (3 kolommen, via col-attribuut) / board (2 kolommen) / portrait (gestapeld).
//
// Gramprijzen: staat er op een sectie een lijst `weights` (bv. [1, 2, 5]), dan
// krijgt elk item naast de 1-gramprijs ook kolommen met de doorgerekende prijs
// per gewicht — zonder korting: prijs × gewicht. Leeg of één gewicht = gewoon
// één prijs, zoals voorheen.

import { priceFor } from '../lib/price.js'

const DOT_COLORS = { g: 'var(--grn)', o: 'var(--org)', r: 'var(--red)' }

const isNewLabel = (s) => /^new!?$/i.test(String(s || '').trim())

function USFlag() {
  return (
    <svg className="flag" viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#f2f2f2" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * (20 / 13)} width="30" height={20 / 13} fill="#d5202e" />
      ))}
      <rect width="13" height={(20 * 7) / 13} fill="#26356e" />
      <g fill="#ffffff">
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => (
            <circle key={`${r}-${c}`} cx={2.2 + c * 3.4} cy={2 + r * 3.3} r="0.75" />
          )),
        )}
      </g>
    </svg>
  )
}

function ItemRow({ item, weights, onOpen }) {
  if (item.group) {
    return <div className="grh">{item.name}</div>
  }
  const many = weights.length > 1
  // lege vulregels (naam + prijs leeg) zijn geen product en dus niet klikbaar
  const isProduct = !!(item.name && item.price) && typeof onOpen === 'function'
  return (
    <div
      className={'row' + (many ? ' row-gw' : '') + (isProduct ? ' row-btn' : '')}
      {...(isProduct
        ? {
            role: 'button',
            tabIndex: 0,
            onClick: () => onOpen(item),
            onKeyDown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onOpen(item)
              }
            },
          }
        : {})}
    >
      {item.dot ? (
        <span
          className="dot"
          style={{
            background: DOT_COLORS[item.dot] || item.dot,
            color: DOT_COLORS[item.dot] || item.dot,
          }}
        />
      ) : null}
      <span className="nm">
        {item.name}
        {item.flag === 'us' ? <USFlag /> : null}
        {item.sub ? (
          isNewLabel(item.sub) ? <span className="newbadge">NEW!</span> : <span className="sub">{item.sub}</span>
        ) : null}
        {item.trophy ? <span className="trophy" role="img" aria-label="topseller">🏆</span> : null}
      </span>
      {many ? (
        weights.map((w, i) => (
          <span className="price gw-cell" key={w}>
            {i === 0 ? item.price : priceFor(item.price, w)}
          </span>
        ))
      ) : item.price ? (
        <span className="price">{item.price}</span>
      ) : null}
    </div>
  )
}

function Section({ section, onOpen }) {
  const weights = Array.isArray(section.weights) ? section.weights : []
  const many = weights.length > 1
  return (
    <section className={'sec' + (many ? ' sec-gw' : '')} style={{ '--sec-fs': section.fontSize || 1 }}>
      <div className="sec-h">
        <span className="pill">{section.name}</span>
        {section.unit ? <span className="unit">{section.unit}</span> : null}
      </div>
      {many && (
        <div className="gw-h" aria-hidden="true">
          {weights.map((w) => (
            <span className="gw-cell" key={w}>
              {w}G
            </span>
          ))}
        </div>
      )}
      <div className="list">
        {section.items.map((it, i) => (
          <ItemRow
            key={i}
            item={it}
            weights={weights}
            onOpen={onOpen ? (item) => onOpen(item, section) : undefined}
          />
        ))}
      </div>
    </section>
  )
}

export default function Board({ card, layout, onOpenProduct }) {
  if (layout === 'poster') {
    // groepeer secties op col-attribuut (1..3)
    const cols = []
    card.sections.forEach((s) => {
      const c = Math.min(3, Math.max(1, s.col || 1))
      ;(cols[c - 1] ||= []).push(s)
    })
    while (cols.length < 3) cols.push([])
    const widths = card.colWidths && card.colWidths.length === 3 ? card.colWidths : [1, 1, 1]
    return (
      <>
        {cols.map((list, i) => (
          <div
            className="bcol"
            key={i}
            /* alleen flexGrow: flex-basis blijft 0 (uit CSS). Een percentage
               hier zou optellen bij de marges van .bcol + .bcol en de
               rechterkolom buiten het scherm duwen. */
            style={{ flexGrow: widths[i] }}
          >
            {list.map((s, j) => (
              <Section key={j} section={s} onOpen={onOpenProduct} />
            ))}
          </div>
        ))}
      </>
    )
  }
  if (layout === 'board') {
    // Bord-layout: twee expliciete flex-kolommen (was CSS-multicol).
    // Multicol liet inhoud die hoger was dan de kaart opgaan in onzichtbare
    // extra kolommen rechts — producten verdwenen gewoon uit beeld, en de
    // fit-logica kon dat niet meten (alleen de hoogste losse sectie).
    // Zoals poster: het duurste blok gaat naar de leegste kolom.
    const cols = [[], []]
    const loads = [0, 0]
    card.sections.forEach((s) => {
      const add = Math.max(1, s.items.length)
      const i = loads[0] <= loads[1] ? 0 : 1
      cols[i].push(s)
      loads[i] += add
    })
    return (
      <>
        {cols.map((list, i) => (
          <div className="bcol" key={i}>
            {list.map((s, j) => (
              <Section key={j} section={s} onOpen={onOpenProduct} />
            ))}
          </div>
        ))}
      </>
    )
  }
  // portrait: alle secties gewoon onder elkaar (het scherm kan scrollen)
  return (
    <>
      {card.sections.map((s, i) => (
        <Section key={i} section={s} onOpen={onOpenProduct} />
      ))}
    </>
  )
}
