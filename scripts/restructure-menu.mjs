// Herstructureer-script voor public/menu.json — eenmalig gebruikt, bewaard
// zodat de TV-herstructurering (Digital Menu Board) reproduceerbaar is.
// Idempotent: opnieuw draaien verandert niets.
//
// Regels:
//  1. lege vulregels (naam + prijs leeg, geen groepskop) volledig verwijderd.
//     Die regels waren alleen spooring; zonder de "gaten" oogt de kaart rustiger
//     en past de tekst groter op het scherm (het fit-systeem verkleint de kaart
//     automatisch zodra iets niet past, dus er valt nooit inhoud buiten beeld).
//  2. HOT DRINKS logisch gehergroepeerd: COFFEE eerst, dan americano /
//     cappuccino / latte / espresso, dan de hot choco's, en pas daarna de
//     THEA-kop met PICKWICK VARIATION direct eronder (die stond eerder los
//     van his eigen groepskop).
//  3. THE HAPPY TOASTY verhuist naar kolom 2 → kolombalans drankenkaart
//     op de 3-koloms TV-poster: 11 / 11 / 10 regels.
//  4. membership-e-mail in de dranken-footer gelijkgetrokken met de centrale
//     footer in menu.json (daar stond 'MEMBER' vs 'MEMBERS' — vermoedelijke
//     typefout; te controleren door de eigenaar).
//  5. tv-profiel: textScale 1.15 → 1.3 — grotere letters voor kijkafstand op
//     een flatscreen; het fit-systeem garandeert dat niets buiten beeld valt.
//
// Gebruik: node scripts/restructure-menu.mjs [--write]

import { readFileSync, writeFileSync } from 'node:fs'

const FILE = new URL('../public/menu.json', import.meta.url)
const write = process.argv.includes('--write')

const isEmptyRow = (it) =>
  Boolean(it && !it.group && !String(it.name || '').trim() && !String(it.price || '').trim())

// gewenste volgorde binnen HOT DRINKS: koppen direct boven hun eigen blok
const HOT_DRINKS_ORDER = {
  COFFEE: 0,
  AMERICANO: 1,
  CAPPUCCINO: 2,
  LATTE: 3,
  ESPRESSO: 4,
  'HOT CHOCO WITH CREAM TOPPING': 5,
  'HOT CHOCO': 6,
  TEA: 7,
  'PICKWICK VARIATION': 8,
}

const MAIL = 'HAPPYDAYSMEMBERS@GMAIL.COM'

const cfg = JSON.parse(readFileSync(FILE, 'utf8'))
const log = []

// 1) vulregels weg
let removed = 0
for (const card of cfg.cards || []) {
  for (const sec of card.sections || []) {
    const before = (sec.items || []).length
    sec.items = (sec.items || []).filter((it) => !isEmptyRow(it))
    removed += before - sec.items.length
    if (before !== sec.items.length) {
      log.push(`vulregels verwijderd: ${card.id}/${sec.name} (${before - sec.items.length})`)
    }
  }
}
if (removed) log.unshift(`totaal ${removed} lege vulregels verwijderd`)

const drinks = (cfg.cards || []).find((c) => c.type === 'drinks')
if (drinks) {
  // 2) hot drinks opnieuw groeperen
  for (const sec of drinks.sections || []) {
    if (sec.name === 'HOT DRINKS') {
      sec.items.sort(
        (a, b) => (HOT_DRINKS_ORDER[a.name] ?? 99) - (HOT_DRINKS_ORDER[b.name] ?? 99)
      )
      log.push('HOT DRINKS gehergroepeerd (PICKWICK direct bij de THEA-kop)')
    }
    // 3) kolombalans drankenkaart
    if (sec.name === 'THE HAPPY TOASTY' && sec.col !== 2) {
      log.push(`THE HAPPY TOASTY kolom ${sec.col} → 2 (balans: 11/11/10)`)
      sec.col = 2
    }
  }
  // 4) e-mail consistent
  for (const s of (drinks.footer && drinks.footer.socials) || []) {
    const cur = String(s.l2 || '').trim().toUpperCase()
    if (/^HAPPYDAYSMEMBERS?@GMAIL\.COM$/.test(cur) && cur !== MAIL) {
      log.push(`dranken-footer e-mail: ${cur} → ${MAIL} (gelijk aan de centrale footer)`)
      s.l2 = MAIL
    }
  }
}

// 5) tv-profiel leesbaarder
if (cfg.profiles && cfg.profiles.tv && cfg.profiles.tv.textScale !== 1.3) {
  log.push(`tv-profiel textScale: ${cfg.profiles.tv.textScale} → 1.3`)
  cfg.profiles.tv.textScale = 1.3
}

for (const l of log) console.log('• ' + l)
if (!log.length) console.log('niets te doen — menu.json is al geherstructureerd')

if (write) {
  writeFileSync(FILE, JSON.stringify(cfg, null, 2) + '\n', 'utf8')
  console.log('\ngeschreven naar public/menu.json')
} else {
  console.log('\nproefrun — gebruik --write om op te slaan')
}
