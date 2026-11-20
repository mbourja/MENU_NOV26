// Sorteer-script voor public/menu.json — eenmalig gebruikt, bewaard zodat
// de volgorde reproduceerbaar is.
//
// Regels:
//  - per sectie: alleen échte producten (naam + prijs) worden gesorteerd op
//    prijs aflopend; gelijke prijs houdt de bestaande volgorde (stabiel).
//  - groepskoppen (group: true, b.v. COFFEE / TEA in HOT DRINKS) blijven
//    boven de producten die eronder horen: items worden verdeeld in blokken
//    per kop, en elk blok wordt apart gesorteerd.
//  - lege vulregels (naam + prijs leeg) gaan achteraan, zodat de resterende
//    ruimte onderaan leeg blijft.
//
// Gebruik: node scripts/sort-menu.mjs [--write]

import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('../public/menu.json', import.meta.url)
const write = process.argv.includes('--write')

const price = (s) => {
  const n = parseFloat(String(s || '').replace(',', '.'))
  return Number.isFinite(n) ? n : null
}

const isProduct = (it) => Boolean(it && it.name && it.price)
const isEmptyRow = (it) => Boolean(it && !it.name && !it.price)

function sortItems(items) {
  // verdeel in blokken: een groepskop begint een nieuw blok
  const blocks = []
  let cur = { header: null, rows: [] }
  for (const it of items) {
    if (it && it.group) {
      blocks.push(cur)
      cur = { header: it, rows: [] }
      continue
    }
    if (isEmptyRow(it)) continue // vulregels tellen niet mee, komen achteraan
    cur.rows.push(it)
  }
  blocks.push(cur)

  const out = []
  for (const b of blocks) {
    if (b.header) out.push(b.header)
    // stabiel sorteren op prijs aflopend
    const sorted = b.rows
      .map((it, i) => ({ it, i }))
      .sort((a, b2) => (price(b2.it.price) ?? -1) - (price(a.it.price) ?? -1) || a.i - b2.i)
      .map((x) => x.it)
    out.push(...sorted)
  }

  const empties = items.filter(isEmptyRow)
  return out.concat(empties)
}

const cfg = JSON.parse(readFileSync(FILE, 'utf8'))
const report = []

// Sorteert ELKE kaart (menukaart én drankenkaart) per sectie aflopend op
// prijs. Groepskoppen (COFFEE / TEA in HOT DRINKS) blijven boven hun eigen
// blok staan en elk blok sorteert apart.
for (const card of cfg.cards || []) {
  for (const sec of card.sections || []) {
    const before = (sec.items || []).filter(isProduct).map((i) => `${i.name} ${i.price}`)
    sec.items = sortItems(sec.items || [])
    const after = sec.items.filter(isProduct).map((i) => `${i.name} ${i.price}`)
    report.push({
      card: card.id,
      section: sec.name,
      changed: JSON.stringify(before) !== JSON.stringify(after),
      count: after.length,
    })
  }
}

for (const r of report) {
  console.log(`${r.changed ? 'GEWIJZIGD' : 'gelijk   '}  ${r.card}/${r.section}  (${r.count} items)`)
}

if (write) {
  writeFileSync(FILE, JSON.stringify(cfg, null, 2) + '\n', 'utf8')
  console.log('\ngeschreven naar public/menu.json')
} else {
  console.log('\nproefrun — gebruik --write om op te slaan')
}
