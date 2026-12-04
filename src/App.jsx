import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import {
  loadConfig,
  initialDevice,
  loadOverrides,
  saveOverrides,
  resolveLayout,
} from './config.js'
import Background from './components/Background.jsx'
import Clouds from './components/Clouds.jsx'
import ChristmasFx from './components/ChristmasFx.jsx'
import MenuFX from './components/MenuFX.jsx'
import LiquidGlass from './components/LiquidGlass.jsx'
import NeonLogo from './components/NeonLogo.jsx'
import Board from './components/Board.jsx'
import Legend from './components/Legend.jsx'
import Footer from './components/Footer.jsx'
import Controls from './components/Controls.jsx'
import MenuMaker from './components/MenuMaker.jsx'
import Sidebar from './components/Sidebar.jsx'
import ProductLightbox from './components/ProductLightbox.jsx'
import { productInfo } from './data/strains.js'
import { perfPreset } from './lib/perf.js'
import IllusImage, { JointSmokeOverlay } from './components/IllusImage.jsx'
import ChristmasTreeIllus from './components/ChristmasTree.jsx'
import handJoint from './assets/hand-joint.png'
import qrReview from './assets/qr-review.jpg'

// Beheer verbergen: dit aantal tikken binnen 1,4 s opent de instellingen.
// Bewust hoog — een klant die het menu leest komt hier nooit.
const TAPS_TO_ADMIN = 20

// In de build gebundelde afbeeldingen (data-URL → werkt ook offline in het
// single-file bestand). Andere namen uit menu.json komen uit public/.
const BUNDLED_ILLUS = { 'hand-joint.png': handJoint, 'qr-review.jpg': qrReview }

// kleurpresets voor de grote wissel-knop (Sidebar): c1/c2 = gradiënt boven/onder,
// glow = gloedkleur, txt = tekstkleur. In CSS komend als --smb1/2/glow/txt.
const SMB_COLORS = {
  neon:   { c1: 'rgba(206, 255, 100, 0.98)', c2: 'rgba(158, 224, 44, 0.96)', glow: 'rgba(140, 235, 30, 0.5)',  txt: '#0a0f05' },
  wit:    { c1: 'rgba(247, 252, 239, 0.98)', c2: 'rgba(214, 226, 203, 0.96)', glow: 'rgba(255, 255, 255, 0.4)',  txt: '#0a0f05' },
  rood:   { c1: 'rgba(255, 122, 122, 0.98)', c2: 'rgba(230, 69, 57, 0.96)',   glow: 'rgba(255, 90, 80, 0.55)',   txt: '#fff2ef' },
  oranje: { c1: 'rgba(255, 196, 107, 0.98)', c2: 'rgba(246, 131, 44, 0.96)',  glow: 'rgba(255, 170, 60, 0.55)',  txt: '#2b1503' },
  blauw:  { c1: 'rgba(126, 200, 255, 0.98)', c2: 'rgba(47, 155, 255, 0.96)',  glow: 'rgba(80, 180, 255, 0.55)',  txt: '#04203a' },
  paars:  { c1: 'rgba(211, 178, 255, 0.98)', c2: 'rgba(154, 91, 255, 0.96)',  glow: 'rgba(170, 110, 255, 0.55)', txt: '#180338' },
}

export default function App() {
  const [cfg, setCfg] = useState(null)
  const [device, setDevice] = useState(initialDevice)
  const [overrides, setOverrides] = useState(loadOverrides)
  const [cardIdx, setCardIdx] = useState(() => {
    try {
      const v = parseInt(localStorage.getItem('hd.card') || '0', 10)
      return v === 1 ? 1 : 0
    } catch {
      return 0
    }
  })
  const [makerOpen, setMakerOpen] = useState(false)
  const [makerInitialTab, setMakerInitialTab] = useState('cards')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  // product-lightbox: { info, item, sectionName, unit, weights } of null
  const [product, setProduct] = useState(null)
  const makerRef = useRef(false)
  makerRef.current = makerOpen
  const uiOpen = useRef(false)
  uiOpen.current = makerOpen
  const [ctlHidden, setCtlHidden] = useState(false)
  // beheer staat standaard UIT: bedieningsbalk onzichtbaar, sneltoetsen dood.
  // Pas na TAPS_TO_ADMIN tikken komt het beheer vrij (zie het tik-effect).
  const [adminMode, setAdminMode] = useState(false)
  const [rotKey, setRotKey] = useState(0)
  const [aspect, setAspect] = useState(() => window.innerWidth / Math.max(1, window.innerHeight))
  // past de kaartinhoud in de beschikbare hoogte (zie het effect hieronder)
  const boardRef = useRef(null)
  const [fitK, setFitK] = useState(1)
  // nette inhoudshoogte behorend bij de laatste fit-meting — portret schaalt
  // de layout-box mee zodat er onder de geschaalde kaart geen lege scroll-ruimte blijft
  const [fitNat, setFitNat] = useState(0)
  // 5× tikken op het scherm → instellingen (naast de S-toets en lang indrukken op het logo)
  const [tapHint, setTapHint] = useState(0)
  const taps = useRef({ n: 0, t: 0 })

  // ?rot=<sec>: rotatie on(le)delijk in de URL (delegate boven configuratie)
  const urlRot = useMemo(() => {
    const v = parseFloat(new URLSearchParams(window.location.search).get('rot'))
    return Number.isFinite(v) && v >= 0 ? v : null
  }, [])

  // ---------- configuratie ----------
  useEffect(() => {
    let on = true
    loadConfig().then((c) => {
      if (on) setCfg(c)
    }).catch((e) => console.error('[app] config laden mislukt', e))
    return () => {
      on = false
    }
  }, [])

  // ---------- grafische overlays (vignet + noise) + illustratie/smoke toepassen ----------
  useEffect(() => {
    try {
      const v = localStorage.getItem('hd.vignette')
      const n = localStorage.getItem('hd.noise')
      const is = localStorage.getItem('hd.illusScale')
      const js = localStorage.getItem('hd.jointSmoke')
      if (v != null) document.documentElement.style.setProperty('--vignette', v)
      if (n != null) document.documentElement.style.setProperty('--noise', n)
      if (is != null) document.documentElement.style.setProperty('--illus-scale', is)
      if (js != null) document.documentElement.style.setProperty('--joint-smoke', js)
    } catch {}
  }, [])

  // ---------- oriëntatie ----------
  useEffect(() => {
    const onResize = () => setAspect(window.innerWidth / Math.max(1, window.innerHeight))
    window.addEventListener('resize', onResize)
    window.addEventListener('orientationchange', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
    }
  }, [])

  const profile = useMemo(() => {
    if (!cfg) return null
    const base = cfg.profiles[device] || cfg.profiles.ipad || Object.values(cfg.profiles)[0]
    return { ...base, ...(overrides[device] || {}), ...(urlRot !== null ? { rotationSeconds: urlRot } : {}) }
  }, [cfg, device, overrides, urlRot])

  const layout = useMemo(() => {
    if (!profile) return 'poster'
    return resolveLayout(profile.layout || 'auto', aspect)
  }, [profile, aspect])

  // ---------- inhoud passend maken (niets valt buiten beeld) ----------
  // Het board krijgt de resterende hoogte; is de inhoud hoger (dranken op een
  // tv, veel gramkolommen), dan schaalt de kaart krimpend mee in plaats van
  // onder de rand te verdwijnen. Een transform verandert de gemeten hoogte
  // niet, dus dit kan niet gaan oscilleren.
  useEffect(() => {
    const el = boardRef.current
    if (!el) return undefined
    let raf = 0
    const fit = () => {
      // alleen de inhoud in de normale flow telt mee: de illustratie hangt
      // absoluut onder het board en hoort juist buiten beeld te vallen, dus die
      // mag de kaart niet verkleinen
      const flow = Array.from(el.children).filter((c) => getComputedStyle(c).position !== 'absolute')
      // Portret: de secties staan ONDER elkaar — dan bepaalt de som van alle
      // blokken (plus de flex-gap ertussen) de hoogte. Met max() leek alles
      // te passen terwijl de meeste secties onder de rand verdwenen.
      // Poster/Bord: de blokken staan NAAST elkaar als kolommen — dan is de
      // hoogste kolom de hoogte.
      let natural = el.scrollHeight
      if (flow.length) {
        natural =
          layout === 'portrait'
            ? flow.reduce((s, c) => s + c.scrollHeight, 0) +
              (parseFloat(getComputedStyle(el).rowGap) || 0) * (flow.length - 1)
            : Math.max(...flow.map((c) => c.scrollHeight))
      }
      // Beschikbare hoogte. el.clientHeight klopt niet voor portret: het board
      // is daar flex:none, dus clientHeight ≈ de inhoudshoogte zelf. Reken
      // dan uit .app terug: min Lower (app) − paddings − header/footer − marges.
      let avail = el.clientHeight
      const appBox = el.closest('.app')
      if (appBox && appBox !== el) {
        const acs = getComputedStyle(appBox)
        let a =
          appBox.clientHeight -
          (parseFloat(acs.paddingTop) || 0) -
          (parseFloat(acs.paddingBottom) || 0)
        for (const c of appBox.children) {
          if (c === el) continue
          const st = getComputedStyle(c)
          if (st.position === 'fixed' || st.position === 'absolute') continue
          a -=
            c.getBoundingClientRect().height +
            (parseFloat(st.marginTop) || 0) +
            (parseFloat(st.marginBottom) || 0)
        }
        const est = getComputedStyle(el)
        a -= (parseFloat(est.marginTop) || 0) + (parseFloat(est.marginBottom) || 0)
        avail = Math.max(0, Math.min(a, el.clientHeight))
      }
      if (!avail || !natural) return
      // 0.28 i.p.v. 0.55: ook op hele kleine schermen mag de kaart letterlijk
      // verplicht verkleinen — producten zichtbaar gaat vóór tekstgrootte.
      let next = Math.min(1, Math.max(0.28, avail / natural))
      // Echt staand scherm (telefoon/tablet in portret): gewoon scrollen.
      // Aanforing portret op een LIGGENDE TV/tablet: verklein tot álle
      // producten in beeld passen (scrollbediening bestaat daar niet).
      if (layout === 'portrait' && aspect <= 1.05) next = 1
      setFitK((prev) => (Math.abs(prev - next) < 0.005 ? prev : next))
      setFitNat((prev) => (Math.abs(prev - natural) < 1 ? prev : natural))
    }
    const soon = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fit)
    }
    soon()
    const ro = new ResizeObserver(soon)
    ro.observe(el)
    Array.from(el.children).forEach((c) => ro.observe(c))
    if (document.fonts?.ready) document.fonts.ready.then(soon).catch(() => {})
    window.addEventListener('resize', soon)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', soon)
    }
  }, [cfg, cardIdx, layout, aspect])

  // ---------- tekstgrootte + lettertype als CSS-var ----------
  useEffect(() => {
    if (profile) {
      const root = document.documentElement
      root.style.setProperty('--ts', String(profile.textScale ?? 1))
      root.style.setProperty('--font', profile.fontFamily || 'Poppins')
      // footer heeft een eigen schaal, los van de kaarttekst
      root.style.setProperty('--ftr-ts', String(profile.footerTextScale ?? 1))
      // kleur-aanpasser: hue-rotatie + verzadiging over het hele menu.
      // Alleen een filter zetten als er echt iets verandert — een filter
      // maakt altijd een dure compositielaag, ook met de standaardwaarden.
      const hue = profile.hueShift ?? 0
      const sat = profile.saturation ?? 1
      root.style.setProperty('--hue', `${hue}deg`)
      root.style.setProperty('--sat', String(sat))
      const active = hue !== 0 || sat !== 1
      root.dataset.hue = active ? 'on' : 'off'
    }
  }, [profile])

  // ---------- prestaties: klasse op <html> voor de zware CSS-lagen ----------
  // .grain en .fx-noise hangen buiten .app, dus die regels kunnen niet op de
  // app-container; vandaar de klasse op het root-element.
  useEffect(() => {
    const light = profile ? perfPreset(profile.perfMode).heavyCss === false : false
    document.documentElement.classList.toggle('perf-light', light)
  }, [profile])

  // ---------- auto-rotatie tussen de kaarten ----------
  useEffect(() => {
    if (!cfg || !profile) return undefined
    const secs = profile.rotationSeconds || 0
    if (secs <= 0 || makerOpen) return undefined
    const id = setInterval(() => {
      setCardIdx((i) => {
        const n = i === 0 ? 1 : 0
        try {
          localStorage.setItem('hd.card', String(n))
        } catch {}
        return n
      })
    }, secs * 1000)
    return () => clearInterval(id)
  }, [cfg, profile, makerOpen, rotKey])

  // ---------- Menu Maker: live meelezen vanaf andere schermen ----------
  // Slaat een ander apparaat (of tab) menu.json op, dan vult deze
  // weergave zichzelf opnieuw — de TV hoeft geen F5.
  useEffect(() => {
    if (!import.meta.hot?.on) return undefined
    const cb = () => {
      if (makerRef.current) return // eigen wijzigingen niet overschrijven
      loadConfig().then(setCfg).catch(() => {})
    }
    import.meta.hot.on('menu-saved', cb)
    return () => import.meta.hot?.off?.('menu-saved', cb)
  }, [])

  // ---------- bediening verbergen bij inactiviteit ----------
  useEffect(() => {
    let t
    const poke = () => {
      setCtlHidden(false)
      clearTimeout(t)
      t = setTimeout(() => setCtlHidden(true), 7000)
    }
    poke()
    const evs = ['pointermove', 'pointerdown', 'keydown', 'wheel']
    evs.forEach((e) => window.addEventListener(e, poke, { passive: true }))
    return () => {
      evs.forEach((e) => window.removeEventListener(e, poke))
      clearTimeout(t)
    }
  }, [])
  // ---------- 20× tikken op het scherm → instellingen ----------
  // Het beheer is bewust onzichtbaar voor klanten: de bedieningsbalk staat
  // permanent verborgen en de instellingen openen pas na 20 tikken binnen
  // 1,4 s. Toets S / M blijven werken voor wie achter de toonbank staat.
  useEffect(() => {
    // tikken op bedieningselementen tellen niet mee (anders opent het paneel
    // zodra iemand twintig keer achter elkaar op een knop tikt). role="button"
    // hoort erbij: de productregels van de kaart zijn divs met die rol.
    const INTERACTIVE = 'button, a, input, select, textarea, label, code, [role="button"]'
    let resetTimer
    const onDown = (e) => {
      // niet meetellen terwijl een paneel al open staat (ref: geen stale closure)
      if (uiOpen.current) return
      const el = e.target instanceof Element ? e.target : null
      if (el && el.closest(INTERACTIVE)) return
      const now = performance.now()
      if (now - taps.current.t > 1400) taps.current.n = 0
      taps.current.t = now
      taps.current.n += 1
      clearTimeout(resetTimer)
      if (taps.current.n >= TAPS_TO_ADMIN) {
        taps.current.n = 0
        setTapHint(0)
        setAdminMode(true)
        setSidebarOpen(true)
        return
      }
      setTapHint(taps.current.n)
      resetTimer = setTimeout(() => {
        taps.current.n = 0
        setTapHint(0)
      }, 1400)
    }
    window.addEventListener('pointerdown', onDown)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      clearTimeout(resetTimer)
    }
  }, [])

  // ---------- scherm wakker houden (kiosk) ----------
  useEffect(() => {
    let lock = null
    const req = async () => {
      try {
        if (!lock && navigator.wakeLock) lock = await navigator.wakeLock.request('screen')
      } catch {}
    }
    req()
    const onVis = () => {
      if (!document.hidden && !lock) req()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      try {
        lock?.release()
      } catch {}
    }
  }, [])

  // ---------- kaart wisselen ----------
  const selectCard = useCallback((i) => {
    setCardIdx(i)
    try {
      localStorage.setItem('hd.card', String(i))
    } catch {}
    setRotKey((k) => k + 1) // rotatietimer herstart
  }, [])

  const setDevicePersist = useCallback((d) => {
    setDevice(d)
    try {
      localStorage.setItem('hd.device', d)
    } catch {}
  }, [])

  const patch = useCallback(
    (p) => {
      setOverrides((o) => {
        const next = { ...o, [device]: { ...(o[device] || {}), ...p } }
        saveOverrides(next)
        return next
      })
    },
    [device],
  )

  const resetProfile = useCallback(() => {
    setOverrides((o) => {
      const n = { ...o }
      delete n[device]
      saveOverrides(n)
      return n
    })
  }, [device])

  // ---------- product-lightbox ----------
  // Weed-, hash-, edibles- en jointregels openen een uitleg-paneel. De
  // info-laag (data/strains.js) hangt cultivar/effecten aan de naam; de
  // kaart blijft de bron van waarheid voor naam en prijs.
  const openProduct = useCallback((item, section) => {
    const info = productInfo(section.name, item)
    if (!info) return
    setProduct({
      info,
      item,
      sectionName: section.name,
      unit: section.unit || '',
      weights: Array.isArray(section.weights) ? section.weights : [],
    })
  }, [])

  const closeProduct = useCallback(() => setProduct(null), [])

  // apparaat gewisseld of productinfo uitgezet terwijl het paneel open stond:
  // dan sluit het mee in plaats van open te blijven op een tv-profiel
  useEffect(() => {
    if (profile && profile.showProductInfo === false) setProduct(null)
  }, [profile])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      ;(document.exitFullscreen || document.webkitExitFullscreen)?.call(document)
    } else {
      const el = document.documentElement
      ;(el.requestFullscreen || el.webkitRequestFullscreen)?.call(el)?.catch?.(() => {})
    }
  }, [])

  // ---------- sneltoetsen (alleen in beheermodus) ----------
  // S = instellingen, M = menu maker, F = fullscreen, ←/→ = kaart, Esc = dicht.
  // Staat het beheer niet vrij (geen 20 tikken gehad), dan doen deze toetsen
  // niets: een klant mag nooit per ongeluk in de editor belanden.
  useEffect(() => {
    const onKey = (e) => {
      if (!adminMode) return
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName || '')) return
      const k = (e.key || '').toLowerCase()
      if (k === 's') setSidebarOpen((p) => !p)
      if (k === 'm') { setMakerInitialTab('cards'); setMakerOpen((p) => !p) }
      if (k === 'f') toggleFullscreen()
      if (k === 'arrowleft' || k === 'arrowright') selectCard(1 - cardIdx)
      if (k === 'escape') {
        setMakerOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cardIdx, selectCard, toggleFullscreen, adminMode])

  // documenttitel per kaart
  useEffect(() => {
    if (cfg) document.title = `Happy Days Coffeeshop — ${cfg.cards[cardIdx]?.label || 'Menu'}`
  }, [cfg, cardIdx])

  // ---------- laden ----------
  if (!cfg || !profile) {
    return (
      <div className="splash">
        <NeonLogo />
      </div>
    )
  }

  const card = cfg.cards[cardIdx] || cfg.cards[0]
  const isDrinks = card.type === 'drinks'
  const bgMode = profile.background === 'particles' ? 1 : 0
  const showIllus = profile.showIllustration !== false && layout === 'poster'
  const illName = (isDrinks ? cfg.illustrations?.drinks : cfg.illustrations?.weed) || ''
  const illSrc = illName ? BUNDLED_ILLUS[illName] || new URL(illName, document.baseURI).href : ''
  const qrName = cfg.illustrations?.qr || ''
  const qrSrc = qrName ? BUNDLED_ILLUS[qrName] || new URL(qrName, document.baseURI).href : ''

  // nieuwe weergave-instellingen (met vangnet-standaarden)
  const calm = !!profile.calm
  const showSwitcher = profile.showMenuButton !== false
  // productinfo bij klikken op een menu-regel: per apparaat aan/uit
  // (tv uit — daar is niemand om te klikken)
  const showProductInfo = profile.showProductInfo !== false
  // echte liquidGL-panelen: WebGL-lensjes i.p.v. de shader-platen
  const liquidGlass = profile.liquidGlass !== false
  // look van de wissel-knop: eigen tekst (leeg = automatisch wisselen),
  // kleurpreset en groottetrap — instelbaar per apparaat in de Sidebar
  const smbLabel = (profile.menuButtonLabel || '').trim()
  const smbSize = (typeof profile.menuButtonSize === 'number' && profile.menuButtonSize > 0)
    ? profile.menuButtonSize : 1
  const smbColor = SMB_COLORS[profile.menuButtonColor] || SMB_COLORS.neon
  const menuFx = profile.menuFx !== false
  // QR-code: grootteschaal + titel boven de code (per apparaat instelbaar)
  const qrScale = (typeof profile.qrScale === 'number' && profile.qrScale > 0) ? profile.qrScale : 1
  const qrTitle = String(profile.qrTitle || '').trim()
  const fxGlow = profile.fxGlow ?? 1
  const smokeIntensity = profile.smokeIntensity ?? 1
  const cloudsMode = profile.clouds || 'off'
  const isXmas = profile.theme === 'kerst'
  // In kerstthema staat de geanimeerde boom op de plek van de meegeleverde
  // hand-joint (alleen op de weed-kaart). Een eigen illustratie blijft
  // gerespecteerd — die vervangen we niet.
  const treeMode = isXmas && !isDrinks && (illName === 'hand-joint.png' || !illName)
  const perf = perfPreset(profile.perfMode)

  return (
    <>
      <Background mode={bgMode} speed={profile.bgSpeed ?? 1} gain={profile.bgGain ?? 1} perf={perf} />
      {cloudsMode !== 'off' && (
        <Clouds
          mode={cloudsMode}
          speed={profile.cloudSpeed ?? 1}
          density={profile.cloudDensity ?? 1}
          tint={profile.cloudTint || '#8fe07a'}
          calm={calm}
          perf={perf}
        />
      )}
      <div className="fx-vignette" aria-hidden="true" />
      <div className="fx-noise" aria-hidden="true" />
      {/* rook van de joint: fixed over het hele scherm, zodat hij ook over de
          PRE-ROLLED-regels heen kan drijven (binnen .board lukt dat niet) */}
      <JointSmokeOverlay active={showIllus && !treeMode} intensity={smokeIntensity} calm={calm} perf={perf} />
      <div className={`app fx-${layout} ${aspect > 1.05 ? 'orient-land' : 'orient-port'} ${isXmas ? 'theme-xmas' : ''} ${liquidGlass ? 'liquid-glass' : ''}`}>
        {/* liquidGL-lens: alléén op de liggende layouts (poster/bord) — die
            passen volledig op het scherm en scrollen nooit, dus de snapshot
            van de lib blijft kloppen. Portret scrollt in .app en de lib sync
            alleen window-scroll (snapshot raakt 'achtergelopen' = ghosting),
            dus daar renderen we de eigen MenuFX-platen. */}
        {menuFx && (!liquidGlass || layout === 'portrait') && <MenuFX glow={fxGlow} calm={calm} perf={perf} />}
        {liquidGlass && layout !== 'portrait' && <LiquidGlass boardKey={`${card.id}-${layout}`} perf={perf} />}
        <ChristmasFx active={isXmas} calm={calm} weight={profile.xmasWeight ?? 1} perf={perf} />
        <header className={`hdr ${card.headerLayout === 'centered' ? 'hdr-centered' : ''}`}>
        <NeonLogo xmas={isXmas} onLongPress={() => setSidebarOpen(true)} />
        {card.headerLayout === 'centered' && (
          <Footer footer={card.footer !== undefined ? card.footer : cfg.footer} stacked />
        )}
        <div
          className="qr-wrap"
          style={{ '--qr-scale': String(qrScale) }}
        >
          {qrTitle ? <span className="qr-title">{qrTitle}</span> : null}
          <div className="qr-slot" title="QR-code voor review (bestandsnaam in menu.json → illustrations.qr)">
            {qrSrc ? <img className="qr-img" src={qrSrc} alt={qrTitle || 'Review QR-code'} /> : <span className="qr-ph">QR</span>}
          </div>
          <span className="qr-label">{cfg.illustrations?.qrText || 'SHARE YOUR EXPERIENCE'}</span>
        </div>
        {card.headerLayout !== 'centered' && card.legend && cfg.legend && <Legend legend={cfg.legend} />}
      </header>

      <main
        className={`board card-fade ${isDrinks ? 'board-drinks' : ''}`}
        key={`${card.id}-${layout}`}
        ref={boardRef}
        data-fit={fitK < 0.999 ? fitK.toFixed(3) : '1'}
        style={
          fitK < 0.999
            ? layout === 'portrait'
              ? // portret: hoogte van de layout-box zie meeschalen (anders
                // blijft er een lege scroll-zone onder de geschaalde kaart),
                // oorsprong top-center zodat de kaart horizontaal gecentreerd blijft
                {
                  transform: `scale(${fitK})`,
                  transformOrigin: 'top center',
                  height: fitNat ? `${Math.round(fitNat * fitK)}px` : undefined,
                }
              : // poster/bord: de breedte meeschalen zodat linksboven
                // exact schermvullend blijft
                { transform: `scale(${fitK})`, transformOrigin: 'top left', width: `${100 / fitK}%` }
            : undefined
        }
      >
        <Board
          card={card}
          layout={layout}
          /* alleen op de weed-kaart, en alleen als dit apparaat productinfo
             heeft (Sidebar: "Productinfo bij klikken"): de drankenkaart heeft
             geen cultivar-info, een tv heeft geen bediening */
          onOpenProduct={isDrinks || !showProductInfo ? undefined : openProduct}
        />
        {showIllus && (treeMode
          ? <ChristmasTreeIllus calm={calm} />
          : <IllusImage src={illSrc} intensity={smokeIntensity} calm={calm} />)}
      </main>

      {card.headerLayout !== 'centered' && <Footer footer={card.footer !== undefined ? card.footer : cfg.footer} />}

      <Controls
        hidden={!adminMode || ctlHidden}
        cards={cfg.cards}
        cardIdx={cardIdx}
        onSelect={selectCard}
        layout={layout}
        onCycleLayout={() => {
          const order = ['poster', 'board', 'portrait']
          patch({ layout: order[(order.indexOf(layout) + 1) % order.length] })
          setRotKey((k) => k + 1)
        }}
        bgMode={bgMode}
        onToggleBg={() => patch({ background: bgMode ? 'smoke' : 'particles' })}
        onFullscreen={toggleFullscreen}
        onSettings={() => setSidebarOpen(true)}
        onMaker={() => setMakerOpen(true)}
      />

      {/* Grote wissel-knop rechtsonder, altijd zichtbaar — de kleine ctl-balk
          verdwijnt na 7 s inactiviteit, deze knop niet. Gaat naar de volgende
          kaart (Show drinks menu ↔ Show weed menu). Per profiel uit te zetten
          (Sidebar: "Wissel-knop rechtsonder tonen") — op een tv staat hij uit,
          op tablet/telefoon aan. */}
      {showSwitcher && (
        <button
          type="button"
          className="show-menu-btn"
          style={{
            '--smb1': smbColor.c1,
            '--smb2': smbColor.c2,
            '--smb-glow': smbColor.glow,
            '--smb-txt': smbColor.txt,
            '--smb-size': String(smbSize),
          }}
          onClick={() => selectCard((cardIdx + 1) % Math.max(1, cfg.cards.length))}
        >
          {cfg.cards.length > 1 ? (
            <>
              <span className="smb-arrow" aria-hidden="true">›</span>
              {smbLabel || (isDrinks ? 'Show weed menu' : 'Show drinks menu')}
            </>
          ) : (
            smbLabel || card.label
          )}
        </button>
      )}

      {/* tik-indicator: laat zien hoeveel van de 20 tikken er binnen zijn.
          Bewust klein en neutraal — een klant ziet hier hooguit per ongeluk
          een paar bolletjes van, nooit een hint naar het beheer. */}
      {tapHint > 0 && (
        <div className="tap-hint tap-hint-count" aria-hidden="true">
          <span className="tap-hint-n">{tapHint}</span>
          <span className="tap-hint-of">/ {TAPS_TO_ADMIN}</span>
        </div>
      )}

      {makerOpen && (
        <MenuMaker
          cfg={cfg}
          setCfg={setCfg}
          cardIdx={cardIdx}
          onSelectCard={selectCard}
          onClose={() => setMakerOpen(false)}
          initialTab={makerInitialTab}
        />
      )}

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        profile={profile}
        onPatch={patch}
        device={device}
        onDevice={setDevicePersist}
      />

      {/* product-uitleg: klik op een regel van de menukaart */}
      <ProductLightbox data={product} onClose={closeProduct} />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
