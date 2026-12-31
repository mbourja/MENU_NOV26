import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { loadConfig, initialDevice, resolveLayout, currentSeason } from './config.js'
import Background from './components/Background.jsx'
import Clouds from './components/Clouds.jsx'
import ChristmasFx from './components/ChristmasFx.jsx'
import MenuFX from './components/MenuFX.jsx'
import LiquidGlass from './components/LiquidGlass.jsx'
import NeonLogo from './components/NeonLogo.jsx'
import Board from './components/Board.jsx'
import Legend from './components/Legend.jsx'
import Footer from './components/Footer.jsx'
import ProductLightbox from './components/ProductLightbox.jsx'
import { productInfo } from './data/strains.js'
import { perfPreset } from './lib/perf.js'
import IllusImage, { JointSmokeOverlay } from './components/IllusImage.jsx'
import ChristmasTreeIllus from './components/ChristmasTree.jsx'
import NewYearFireworks from './components/Fireworks.jsx'
import handJoint from './assets/hand-joint.png'
import qrReview from './assets/qr-review.jpg'

// In de build gebundelde afbeeldingen (data-URL → werkt ook offline in het
// single-file bestand). Andere namen uit menu.json komen uit public/.
const BUNDLED_ILLUS = { 'hand-joint.png': handJoint, 'qr-review.jpg': qrReview }

// kleurpresets voor de grote wissel-knop (uit menu.json): c1/c2 = gradiënt boven/onder,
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
  // apparaat komt uit ?device= of automatische detectie — niet meer uit localStorage
  const [device] = useState(initialDevice)
  const [cardIdx, setCardIdx] = useState(() => {
    try {
      const v = parseInt(localStorage.getItem('hd.card') || '0', 10)
      return v === 1 ? 1 : 0
    } catch {
      return 0
    }
  })
  // product-lightbox: { info, item, sectionName, unit, weights } of null
  const [product, setProduct] = useState(null)
  // seizoen: elke minuut opnieuw beoordelen zodat een kiosk die doorloopt
  // over middernacht (30 dec → 31 dec, 2 jan → 3 jan) vanzelf omschakelt
  const [season, setSeason] = useState(currentSeason)
  const [rotKey, setRotKey] = useState(0)
  const [aspect, setAspect] = useState(() => window.innerWidth / Math.max(1, window.innerHeight))
  // past de kaartinhoud in de beschikbare hoogte (zie het effect hieronder)
  const boardRef = useRef(null)
  const [fitK, setFitK] = useState(1)
  // nette inhoudshoogte behorend bij de laatste fit-meting — portret schaalt
  // de layout-box mee zodat er onder de geschaalde kaart geen lege scroll-ruimte blijft
  const [fitNat, setFitNat] = useState(0)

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
    // Alleen menu.json (+ de ?rot URL-override) bepaalt het profiel.
    return { ...base, ...(urlRot !== null ? { rotationSeconds: urlRot } : {}) }
  }, [cfg, device, urlRot])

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
    if (secs <= 0) return undefined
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
  }, [cfg, profile, rotKey])

  // ---------- menu.json live meelezen ----------
  // Wordt menu.json opgeslagen (bijv. via POST /api/menu door een externe
  // editor), dan laadt deze weergave zichzelf opnieuw — de TV hoeft geen F5.
  useEffect(() => {
    if (!import.meta.hot?.on) return undefined
    const cb = () => loadConfig().then(setCfg).catch(() => {})
    import.meta.hot.on('menu-saved', cb)
    return () => import.meta.hot?.off?.('menu-saved', cb)
  }, [])

  // ---------- seizoen volgen (kiosk) ----------
  useEffect(() => {
    const id = setInterval(() => setSeason(currentSeason()), 60_000)
    return () => clearInterval(id)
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
  // kleurpreset en groottetrap — instelbaar per apparaat in menu.json
  const smbLabel = (profile.menuButtonLabel || '').trim()
  const smbSize = (typeof profile.menuButtonSize === 'number' && profile.menuButtonSize > 0)
    ? profile.menuButtonSize : 1
  const smbColor = SMB_COLORS[profile.menuButtonColor] || SMB_COLORS.neon
  const menuFx = profile.menuFx !== false
  // QR-code: grootteschaal + titel boven de code (uit menu.json)
  const qrScale = (typeof profile.qrScale === 'number' && profile.qrScale > 0) ? profile.qrScale : 1
  const qrTitle = String(profile.qrTitle || '').trim()
  const fxGlow = profile.fxGlow ?? 1
  const smokeIntensity = profile.smokeIntensity ?? 1
  const cloudsMode = profile.clouds || 'off'
  // 1 t/m 30 dec = kerst; 31 dec t/m 2 jan = Happy New Year (geen kerst)
  const isNewYear = season === 'newyear' || profile.theme === 'newyear'
  const isXmas = season === 'kerst' || (profile.theme === 'kerst' && !isNewYear)
  const nyYear = new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0)
  // In kerstthema staat de geanimeerde boom op de plek van de meegeleverde
  // hand-joint (alleen op de weed-kaart). Een eigen illustratie blijft
  // gerespecteerd — die vervangen we niet.
  const treeMode = isXmas && !isDrinks && (illName === 'hand-joint.png' || !illName)
  const perf = perfPreset(profile.perfMode)

  return (
    <>
      <Background mode={bgMode} speed={profile.bgSpeed ?? 1} gain={profile.bgGain ?? 1} perf={perf} />
      {isNewYear && <NewYearFireworks perf={perf} calm={calm} />}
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
        <NeonLogo xmas={isXmas} />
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
        {isNewYear && (
          <div className="ny-banner" aria-hidden="true">HAPPY NEW YEAR <span>{nyYear}</span></div>
        )}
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
             heeft (showProductInfo in menu.json): de drankenkaart heeft geen
             cultivar-info, een tv heeft geen bediening */
          onOpenProduct={isDrinks || !showProductInfo ? undefined : openProduct}
        />
        {showIllus && (treeMode
          ? <ChristmasTreeIllus calm={calm} />
          : <IllusImage src={illSrc} intensity={smokeIntensity} calm={calm} />)}
      </main>

      {card.headerLayout !== 'centered' && <Footer footer={card.footer !== undefined ? card.footer : cfg.footer} />}

      {/* Grote wissel-knop rechtsonder. Gaat naar de volgende kaart
          (Show drinks menu ↔ Show weed menu). Aan/uit per profiel via
          showMenuButton in menu.json — op een tv staat hij uit, op tablet/
          telefoon aan. */}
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

      {/* product-uitleg: klik op een regel van de menukaart */}
      <ProductLightbox data={product} onClose={closeProduct} />
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
