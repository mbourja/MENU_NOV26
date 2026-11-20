// ============================================================
// Config-lader — public/menu.json is de bron van waarheid
// (handmatig aanpasbaar, of via de Menu Maker: toets M → Opslaan).
// Laadvolgorde: menu.json → (oud) config.xml → ingebouwde kopie.
// Die ingebouwde kopie wordt bij de build uit menu.json gebakken
// (__MENU_FALLBACK__ via vite define) — dus altijd automatisch in sync.
// ============================================================

export async function loadConfig() {
  // 0) lokaal bewaarde bewerkingen (Menu Maker op een statische host zoals
  //    Vercel: daar is geen schrijfbare schijf, dus POST /api/menu faalt en
  //    de bewerking staat in localStorage). "Herlaad" wist deze laag.
  const local = readLocalMenu()
  if (local) {
    try {
      return normalizeMenu(local)
    } catch {
      /* kapot: negeren en gewoon van schijf laden */
    }
  }
  // 1) menu.json (dev-, preview- of elke statische server)
  try {
    const res = await fetch('menu.json', { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return normalizeMenu(await res.json())
  } catch {
    /* valt terug op legacy / ingebouwd */
  }
  // 2) legacy: public/config.xml (oude setup zonder menu.json)
  try {
    const res = await fetch('config.xml', { cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return normalizeMenu(parseConfig(await res.text()))
  } catch {
    /* valt terug op ingebouwde kopie */
  }
  // 3) ingebouwde kopie (offline single-file / file://)
  try {
    return normalizeMenu(JSON.parse(__MENU_FALLBACK__))
  } catch (err) {
    console.error('[config] geen configuratie beschikbaar', err)
    throw err
  }
}

const num = (v, d) => {
  const n = parseFloat(v)
  return Number.isFinite(n) ? n : d
}

// ------------------------------------------------------------
// Lokaal bewaarde menu-bewerkingen.
// Op Vercel (en elke statische host) is er geen schrijfbare schijf: de
// Menu Maker kan daar niet naar public/menu.json schrijven. In plaats van
// de wijziging kwijt te raken bewaren we hem hier — per browser — en de
// app laadt hem vóór menu.json. Zo blijven wijzigingen wél staan na een
// herlaad. "Herlaad" in de Menu Maker wist deze laag.
// ------------------------------------------------------------
const LOCAL_MENU_KEY = 'hd.menu.local'

export function readLocalMenu() {
  try {
    const raw = localStorage.getItem(LOCAL_MENU_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed && Array.isArray(parsed.cards) ? parsed : null
  } catch {
    return null
  }
}

export function saveLocalMenu(cfgObj) {
  try {
    localStorage.setItem(LOCAL_MENU_KEY, JSON.stringify(cfgObj))
    return true
  } catch {
    // quota vol of privé-modus: dan kan het niet en zeggen we dat eerlijk
    return false
  }
}

export function clearLocalMenu() {
  try {
    localStorage.removeItem(LOCAL_MENU_KEY)
  } catch {}
}

// ------------------------------------------------------------
// Normalisatie: vult ontbrekende velden met standaarden aan, zodat
// een hand-aangepast menu.json compact mag blijven (lege velden
// gewoon weglaten). Gooit alleen fout bij compleet lege config.
// ------------------------------------------------------------
export function normalizeMenu(raw) {
  const m = raw && typeof raw === 'object' ? raw : {}
  const out = {}
  if (m.__help) out.__help = String(m.__help)

  out.profiles = {}
  for (const [id, p] of Object.entries(m.profiles || {})) {
    out.profiles[id] = {
      id,
      layout: p.layout || 'auto',
      textScale: num(p.textScale, 1),
      fontFamily: String(p.fontFamily || 'Poppins'),
      rotationSeconds: num(p.rotationSeconds ?? p.rotation, 0),
      background: p.background || 'smoke',
      bgSpeed: num(p.bgSpeed, 1),
      bgGain: num(p.bgGain, 1),
      showIllustration: p.showIllustration !== false && p.illustrations !== 'no',
      // grote wissel-knop rechtsonder ("Show drinks menu"): standaard aan.
      // Tv's hebben die meestal niet nodig, tablets/telefoons wel.
      showMenuButton: p.showMenuButton !== false,
      // look van de wissel-knop: eigen tekst (leeg = automatisch), kleurpreset
      // en groottestap — alle per apparaat instelbaar via de Sidebar
      menuButtonLabel: String(p.menuButtonLabel || ''),
      menuButtonColor: String(p.menuButtonColor || 'neon'),
      menuButtonSize: num(p.menuButtonSize, 1.5),
      // QR-code in de kop: grootteschaal (0.6–2.2×) en een eigen titel
      // boven de code. Beide per apparaat instelbaar via de Sidebar.
      qrScale: num(p.qrScale, 1),
      qrTitle: String(p.qrTitle || ''),
      // footer heeft een EIGEN tekstschaal, los van textScale: de balk onderin
      // moet kleiner kunnen dan de kaart, ook als de kaarttekst groot staat.
      footerTextScale: num(p.footerTextScale, 1),
      // product-lightbox (klik op een menu-regel): standaard aan. Een tv is
      // een kijk-scherm zonder bediening, daar staat hij uit.
      showProductInfo: p.showProductInfo !== false,
      // nieuwe weergave-instellingen (zie het lichte instellingenpaneel)
      menuFx: p.menuFx !== false,
      // echte liquidGL-lensjes (WebGPU/WebGL-refractie) i.p.v. de eigen
      // shader-platen; met de CSS-fallback (backdrop-filter) als geen GPU
      liquidGlass: p.liquidGlass !== false,
      // prestaties: 'full' | 'balanced' | 'light' — bepaalt resoluties en
      // frame-budget van de sfeerlagen (zie src/lib/perf.js)
      perfMode: ['full', 'balanced', 'light'].includes(p.perfMode) ? p.perfMode : 'balanced',
      fxGlow: num(p.fxGlow, 1),
      smokeIntensity: num(p.smokeIntensity, 1),
      calm: !!p.calm,
      // wolkenlaag: 'off' | 'band' (strook onderaan) | 'full' (hele achtergrond)
      clouds: ['off', 'band', 'full'].includes(p.clouds) ? p.clouds : 'off',
      cloudSpeed: num(p.cloudSpeed, 1),
      cloudDensity: num(p.cloudDensity, 1),
      cloudTint: String(p.cloudTint || '#8fe07a'),
      // thema: 'dark' | 'kerst' (slingers + lampjes)
      theme: p.theme === 'kerst' ? 'kerst' : 'dark',
      // gewicht van de kerstversiering (dikte slinger + grootte lampen)
      xmasWeight: num(p.xmasWeight, 1),
      // kleur-aanpasser op het hele menu
      hueShift: num(p.hueShift, 0),
      saturation: num(p.saturation, 1),
    }
  }
  if (!Object.keys(out.profiles).length) {
    out.profiles.ipad = {
      id: 'ipad',
      layout: 'auto',
      textScale: 1,
      rotationSeconds: 20,
      background: 'smoke',
      bgSpeed: 1,
      bgGain: 1,
      showIllustration: true,
    }
  }

  out.legend = {
    strains: (m.legend && m.legend.strains ? m.legend.strains : []).map((s) => ({
      name: String(s.name || ''),
      color: String(s.color || 'grn'),
      text: String(s.text || ''),
    })),
    note: String((m.legend && m.legend.note) || ''),
  }

  out.illustrations = {
    weed: String((m.illustrations && m.illustrations.weed) || ''),
    drinks: String((m.illustrations && m.illustrations.drinks) || ''),
    qr: String((m.illustrations && m.illustrations.qr) || ''),
    qrText: String((m.illustrations && m.illustrations.qrText) || ''),
  }

  out.cards = (Array.isArray(m.cards) ? m.cards : []).map((card, ci) => {
    const c = {
      id: String(card.id || `kaart${ci + 1}`),
      label: String(card.label || 'Kaart'),
      type: card.type === 'drinks' ? 'drinks' : 'weed',
      legend: !!card.legend,
      headerLayout: card.headerLayout === 'centered' ? 'centered' : 'default',
      // relatieve kolombreedtes (poster-layout): [1,1,1] = gelijk verdeeld
      colWidths: (Array.isArray(card.colWidths) && card.colWidths.length === 3
        ? card.colWidths.map((w) => Math.min(3, Math.max(0.4, num(w, 1))))
        : [1, 1, 1]),
      sections: (Array.isArray(card.sections) ? card.sections : []).map((s) => ({
        name: String(s.name || ''),
        unit: String(s.unit || ''),
        col: Math.min(3, Math.max(1, Math.round(num(s.col, 1)))),
        fontSize: num(s.fontSize, 1),
        // Gramprijzen: bv. [1, 2, 5] toont naast de 1-gramprijs ook 2 en 5 gram
        // (prijs × gewicht, zonder korting). Leeg = één prijs per item.
        weights: (Array.isArray(s.weights) ? s.weights : [])
          .map((w) => num(w, 0))
          .filter((w) => w > 0)
          .filter((w, i, a) => a.indexOf(w) === i)
          .sort((a, b) => a - b),
        items: (Array.isArray(s.items) ? s.items : []).map((it) => ({
          name: String(it.name || ''),
          price: it.price != null ? String(it.price) : '',
          dot: it.dot ? String(it.dot) : '',
          sub: it.sub ? String(it.sub) : '',
          trophy: !!it.trophy,
          flag: it.flag ? String(it.flag) : '',
          group: !!it.group,
        })),
      })),
    }
    // Footer per kaart: aanwezig = eigen footer (leeg = geen footer op deze
    // kaart), afwezig = terugval op de centrale footer bovenin menu.json.
    if (card && typeof card === 'object' && 'footer' in card) {
      const sf = card.footer && typeof card.footer === 'object' ? card.footer.socials : null
      c.footer = {
        socials: (Array.isArray(sf) ? sf : []).map((s) => ({
          icon: String(s.icon || 'instagram'),
          l1: String(s.l1 ?? s.line1 ?? ''),
          l2: String(s.l2 ?? s.line2 ?? ''),
        })),
      }
    }
    return c
  })
  if (!out.cards.length) throw new Error('geen kaarten gevonden in de configuratie')

  out.footer = {
    socials: (m.footer && m.footer.socials ? m.footer.socials : []).map((s) => ({
      icon: String(s.icon || 'instagram'),
      l1: String(s.l1 ?? s.line1 ?? ''),
      l2: String(s.l2 ?? s.line2 ?? ''),
    })),
  }

  return out
}

export function parseConfig(xmlText) {
  const doc = new DOMParser().parseFromString(xmlText, 'application/xml')
  if (doc.querySelector('parsererror')) throw new Error('config.xml: parsefout')

  const q = (sel, el = doc) => Array.from(el.querySelectorAll(sel))
  const at = (el, name, dflt = '') => (el.getAttribute(name) ?? dflt)

  const profiles = {}
  for (const p of q('profiles > profile')) {
    profiles[at(p, 'id')] = {
      id: at(p, 'id'),
      layout: at(p, 'layout', 'auto'),
      textScale: parseFloat(at(p, 'textScale', '1')) || 1,
      rotationSeconds: parseFloat(at(p, 'rotation', '0')) || 0,
      background: at(p, 'background', 'smoke'),
      bgSpeed: parseFloat(at(p, 'bgSpeed', '1')) || 1,
      bgGain: parseFloat(at(p, 'bgGain', '1')) || 1,
      showIllustration: at(p, 'illustrations', 'yes') !== 'no',
    }
  }

  const legendEl = doc.querySelector('legend')
  const legend = {
    strains: legendEl
      ? q('strain', legendEl).map((s) => ({
          name: at(s, 'name'),
          color: at(s, 'color'),
          text: s.textContent.trim(),
        }))
      : [],
    note: legendEl?.querySelector('note')?.textContent.trim() || '',
  }

  const illEl = doc.querySelector('illustrations')
  const illustrations = {
    weed: illEl?.getAttribute('weed') || '',
    drinks: illEl?.getAttribute('drinks') || '',
  }

  const cards = q('cards > card').map((c) => ({
    id: at(c, 'id', 'card'),
    label: at(c, 'label', 'Kaart'),
    type: at(c, 'type', 'weed'),
    legend: at(c, 'legend') === 'yes',
    sections: q('section', c).map((s) => ({
      name: at(s, 'name'),
      unit: at(s, 'unit'),
      col: parseInt(at(s, 'col', '1'), 10) || 1,
      weights: (at(s, 'weights') || '')
        .split(/[, ]+/)
        .map((w) => parseFloat(w))
        .filter((w) => Number.isFinite(w) && w > 0),
      items: q('item', s).map((i) => ({
        name: at(i, 'name'),
        price: at(i, 'price'),
        dot: at(i, 'dot'),
        sub: at(i, 'sub'),
        trophy: i.hasAttribute('trophy'),
        flag: at(i, 'flag'),
        group: i.hasAttribute('group'),
      })),
    })),
  }))

  const footer = {
    socials: q('footer > social').map((s) => ({
      icon: at(s, 'icon', 'instagram'),
      l1: at(s, 'line1'),
      l2: at(s, 'line2'),
    })),
  }

  if (!cards.length || !Object.keys(profiles).length) throw new Error('config.xml: leeg of ongeldig')
  return normalizeMenu({ profiles, legend, illustrations, cards, footer })
}

// ---------- apparaat & layout ----------

export const DEVICE_IDS = ['tv', 'ipad', 'mobiel']

export function detectDevice() {
  const w = window.innerWidth
  const h = window.innerHeight
  const aspect = w / Math.max(1, h)
  const touch = window.matchMedia('(pointer: coarse)').matches
  // Tv = groot scherm ZONDER muis/vinger. Een desktop-browser met een breed
  // venster heeft altijd een fijne pointer + hover en is géén tv — die kreeg
  // eerder het tv-profiel (en dus geen productinfo/geen wissel-knop).
  if (!hasPointer() && aspect > 1.35 && w >= TV_MIN_WIDTH) return 'tv'
  if (touch && Math.min(w, h) <= 560) return 'mobiel'
  return 'ipad'
}

// Breedte waarboven een niet-aanraakscherm als tv geldt. De app gebruikt
// dezelfde grens bij het kiezen van het profiel; de Sidebar gebruikt hem om
// te kunnen uitleggen wáárom een scherm op het tv-profiel uitkomt.
export const TV_MIN_WIDTH = 1500

// Heeft dit scherm een echte bediening (muis of vinger)? Een tv niet.
// Een tv heeft alleen een afstandsbediening: geen fijne pointer en geen
// hover. Een touch-laptop heeft wél hover en telt dus als bedienbaar.
export const hasPointer = () =>
  window.matchMedia('(pointer: fine)').matches || window.matchMedia('(hover: hover)').matches

export function initialDevice() {
  try {
    const q = new URLSearchParams(window.location.search).get('device')
    if (q && DEVICE_IDS.includes(q)) return q
    const saved = localStorage.getItem('hd.device')
    if (saved && DEVICE_IDS.includes(saved)) return saved
  } catch {}
  return detectDevice()
}

export function resolveLayout(layout, aspect) {
  if (layout && layout !== 'auto') return layout
  return aspect > 1.05 ? 'poster' : 'portrait'
}

// ---------- per-apparaat overschrijvingen (instellingenpaneel) ----------

const OVR_KEY = 'hd.overrides.v1'

export function loadOverrides() {
  try {
    return JSON.parse(localStorage.getItem(OVR_KEY) || '{}') || {}
  } catch {
    return {}
  }
}

export function saveOverrides(o) {
  try {
    localStorage.setItem(OVR_KEY, JSON.stringify(o))
  } catch {}
}
