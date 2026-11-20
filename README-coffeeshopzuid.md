# coffeeshopzuid.nl — landingspagina, SEO-checklist & compliance

Deze map bevat alles voor de nieuwe domeinnaam **coffeeshopzuid.nl**, gekocht als
SEO-domein voor de Happy Days-coffeeshop aan de Amsteldijk 139 in Amsterdam-Zuid
(Rivierenbuurt, vlak bij Amstelstation).

```
landing/
  index.html    ← informatieve gids (v3: Hallmark Newsprint, JSON-LD intact)
  tokens.css    ← scaffolding-variabelen (Hallmark)
  base.css      ← scaffolding-gapregels (Hallmark Floor)
  page.css      ← pagina-eigen stijl + stamp/Picks
  fonts/        ← zelfgehoste woff2 (Zilla Slab 700, Spectral 400/italic, Libre Franklin 500)
  logo.webp     ← favicon/og-image (TODO: eigen 1200×630 og-image)
  robots.txt    ← instructies voor zoekmachines
  sitemap.xml   ← sitemap (1 URL) voor Search Console
  .hallmark/    ← build-gegevens (log.json, preflight.json)
README-coffeeshopzuid.md  ← dit bestand
```

> **v3.2 (9 november 2026, Hallmark full redesign, draw `dee6d7`)**: de hele
> layout is hernieuwd rond betrouwbaarheid: hero **Poster** (kop + één zin +
> uren-tafel + acties, alles in normale flow), nav **slab**, footer **mast**,
> buurten als **plat hairline-grid** (geen horizontale scroll), band-pagina
> gesloten met de visit-fiche. Geen sticky-elementen, geen scroll-snap, geen
> dubbele CSS-blokken. Toggle, hreflang, `tel:`, JSON-LD en alle feiten bleven:
> links 17/17 en script hooks 2/2 aantoonbaar behouden (`--kept`). Beide
> foto's staan nu **lokaal** in `landing/img/` (geen Wikimedia-hotlink),
> bijschriften hebben `data-keep` (slot-regel van base.css verbergde ze),
> buurtenraster is ≥60rem vast 5 kolommen (oranje data). Finish-review
> (subagent) oordeelde `fix` op 3 punten — alle drie opgelost, daarna
> `ship`. Lighthouse lokaal: 100 / 100 / 100 op beide paginas. `sloplint`:
> 0 FAIL, 0 WARN; NOTE woordbudget (EN 583 / NL 536 boven 450 — feiten
> bewust behouden).
>
> **v3.1 (november 2026, tweetalig)**: Engelse toerist-root
> (`index.html`, lang `en-GB`) naast een Nederlandse parallel
> (`nederlands.html`, kanonisch eigen URL), met `.lang`-switcher in de mast,
> hreflang en-GB / nl-NL / x-default en sitemap-paren. Tellende CTA's liggen
> nu in de hero: menukaart (primair), Google Maps-route en `tel:`-link
> (+31 20 661 3986). JSON-LD is per taal vertaald (EN + NL), FAQ 8 vragen
> intact; LocalBusiness-feiten ongewijzigd. Lighthouse lokaal: 100 / 100 / 100
> op beide paginas, nul bevindingen. `sloplint`: 0 FAIL, 0 WARN; NOTE
> woordbudget (EN 619, NL 583 boven 450 — feiten bewust behouden).
>
> **v3-ontwerp (november 2026, Hallmark)**: volledige Hallmark-redesign op
> thema **Newsprint** (deal 2/3, full-depth). Systeem: `tokens.css` +
> `base.css` (scaffold) en `page.css` (pagina-eigen stijl, met Hallmark-stamp
> regel 1). Zelfs-gehoste fonts in `landing/fonts/` (Zilla Slab 700, Spectral
> 400 + italic, Libre Franklin 500; latin-subset woff2) — geen extern
> font-verzoek, geen cookies, geen tracking. Held: Corridor-concept omgezet
> naar een redactionele **tijdtafel** met uren en adres; nav: edge mast;
> footer: letter close. Draw + Picks staan als comment boven in `page.css`,
> de build-log in `landing/.hallmark/log.json`.
> Lighthouse (lokaal): 100 / 100 / 100, nul bevindingen.
> `sloplint` statisch: 0 FAIL, 0 WARN; één NOTE: 576 woorden boven het
> 450-budget (feiten uit v1 zijn bewust behouden; redesign-regel "keep the
> content" wint van het copybudget).

Feitengegevens zoals gebruikt op de pagina (**vóór livegang even verifiëren**):

| Gegeven | Waarde |
|---|---|
| Adres | Amsteldijk 139, 1079 LE Amsterdam (Rivierenbuurt, stadsdeel Zuid) |
| Telefoon | +31 20 661 3986 |
| Openingstijden | ma–za 08:00–00:00, zo 09:00–00:00 ⚠️ verifiëren |
| E-mail | happydaysmember@gmail.com |
| Instagram | [@happydaysamsterdam](https://www.instagram.com/happydaysamsterdam/) |
| Menukaart | [happydaysamsterdam.com](https://happydaysamsterdam.com/) |

---

## 1. Live zetten (Netlify)

De landingspagina is een losse statische site. **Keuze A (aanbevolen)** zet hem
op coffeeshopzuid.nl; **keuze B** maakt van het domein een alias van de
menukaart-site.

### Keuze A — aparte site (aanbevolen)

1. Ga naar [app.netlify.com](https://app.netlify.com) → **Add new site** →
   drag & drop de map `landing/` (Netlify Drop). Met de repo gekoppeld kan het
   ook zo: build command leeg, publish directory `landing`.
2. Site configuration → **Domain management** → **Add domain** →
   `coffeeshopzuid.nl` en `www.coffeeshopzuid.nl` toevoegen. Kies
   `coffeeshopzuid.nl` als **Primary domain**; Netlify verzorgt dan automatisch
   een 301-redirect van `www` naar het blote domein.
3. DNS bij de registrar:
   - A-record `@` → `75.2.60.117` (Netlify load-balancer)
   - CNAME `www` → `<site-naam>.netlify.app`
4. SSL (Let's Encrypt) verloopt automatisch; check de vinkjes in Domain
   management.
5. Extra: maak een mailbox `info@coffeeshopzuid.nl` bij je registrar/hosting —
   professioneler dan het gmail-adres (waarnaar de pagina later kan
   doorverwijzen als voorlopig adres).

**Waarom A boven B:** een extra domein levert alleen rankingwinst als er *op
het domein zelf* unieke, nuttige content staat. De landingspagina is daarvoor
gebouwd: canonical naar zichzelf, LocalBusiness- en FAQ-JSON-LD, en doorlinks
naar de menukaart.

### Keuze B — alias van de bestaande menukaart-site

Wil je liever de volledige menukaart-app op coffeeshopzuid.nl tonen:

1. **Domain management** van de *bestaande* site (happydaysamsterdam.com) →
   `coffeeshopzuid.nl` en `www.coffeeshopzuid.nl` toevoegen (DNS hetzelfde
   als hierboven).
2. Let op: de `landing/`-pagina kan dan **niet óók** op die host staan — één
   root per hostname. Kies dus of je de alias gebruikt of de landing, niet
   beide op coffeeshopzuid.nl.

In beide gevallen is de `index.html` van de app sinds dit project uitgerust
met `<link rel="canonical">` naar `https://happydaysamsterdam.com/` plus
Open Graph-tags, zodat Google in het alias-scenario de content netjes
consolideert naar je hoofddomein en er **geen dubbele content** ontstaat.

---

## 2. SEO-acties vóór en na livegang

**Vóór livegang**

- [ ] Openingstijden, telefoonnummer en adres verifiëren — zowel in de
      zichtbare teksten als in de JSON-LD en FAQ van `landing/index.html`.
- [ ] Maak een og-image van **1200×630 px** (JPG/PNG; WebP wordt niet
      overal als social-card geaccepteerd). Bijv. neon-logo +
      "Coffeeshop Amsterdam-Zuid · Happy Days". Zet het bestand in `landing/`
      en verwijs ernaar in `<meta property="og:image">` en
      JSON-LD `"image"`/`"logo"`.

**Zoekmachines**

- [ ] [Google Search Console](https://search.google.com/search-console): voeg
      `coffeeshopzuid.nl` (naast happydaysamsterdam.com) toe en verifieer via
      DNS TXT-record.
- [ ] In GSC → coffeeshopzuid.nl → Sitemaps:
      `https://coffeeshopzuid.nl/sitemap.xml` indienen; daarna via
      **URL-inspectie** indexing aanvragen voor de root-URL.
- [ ] [Bing Webmaster Tools](https://www.bing.com/webmasters): idem
      ("Import from Google" maakt dit snel werk).
- [ ] [PageSpeed Insights](https://pagespeed.web.dev) check: de pagina heeft
      nul externe verzoeken, dus 95+ is haalbaar.

**Google Bedrijfsprofiel (lokaal dé belangrijkste pijler)**

- [ ] Profiel claimen/beheren op [business.google.com](https://business.google.com)
      met categorie **Coffeeshop**, openingstijden, telefoonnummer, foto's.
- [ ] Website-veld invullen (`https://coffeeshopzuid.nl` of
      happydaysamsterdam.com — kies één primaire en houd die consistent).
- [ ] Recensies systematisch beantwoorden; dit helpt je lokale ranking én
      reputatie.

**Backlinks & vermeldingen (autoriteit opbouwen)**

- [ ] Instagram-bio: link naar coffeeshopzuid.nl of de menukaart.
- [ ] Bestaande coffeeshop-vermeldingen bijwerken met de website-URL:
      [DutchCoffeeshops.com](https://dutchcoffeeshops.com/nl/in/amsterdam/coffeeshop-happy-days-1),
      [Coffeeshopfinder.nl](https://coffeeshopfinder.nl/en/coffeeshops/amsterdam/happy-days-amsterdam),
      [coffeeshopsamsterdam.com](https://coffeeshopsamsterdam.com/coffeeshop/happy-days/).
- [ ] **Tripadvisor-claim** (staat onclaimed!) en **Apple Maps-claim**:
      kleine moeite, grote lokale zichtbaarheid.
- [ ] Kruislink vanaf de menukaartsite naar coffeeshopzuid.nl — bv. extra
      footerregel in `public/menu.json` (Menu Maker → *Onderkant*).

**Monitoren**

- [ ] Na ± 2–6 weken in Search Console kijken naar query's zoals
      "coffeeshop amsterdam zuid", "coffeeshop amstel",
      "coffeeshop rivierenbuurt", "coffeeshop near amstel station".
- [ ] Index-staat checken op beide domeinen; alias/B-route: check dat alleen
      happydaysamsterdam.com in de index staat.

---

## 3. Compliance — Nederlandse regels & gedoogbeleid ⚖️

De landingspagina is bewust **sober en informatief** gehouden, omdat het
gedoogbeleid (en de Amsterdamse coffeeshopvoorschriften) **actieve reclame
voor softdrugs beperkt**: geen aanprijzende uitingen, geen gericht zijn op
jongeren, geen aanbiedingen of kortingen, en geen prijzentabellen op de
pagina zelf. Wat op de pagina en
in dit project is gedaan om binnen die lijn te blijven:

- **18+ prominent**: badge in de kop, huisregels, FAQ en de voetnoot onderaan
  de pagina, plus `<meta name="rating" content="adult">` (zoekmachines
  classificeren de pagina als 18+; helpt SafeSearch-filtering).
- **Geen prijzen of acties op de landingspagina**: "deals", "korting" of
  "het beste wiet van Amsterdam" bewust weggelaten; prijzen uitsluitend via
  de menulink naar happydaysamsterdam.com (informatieve menukaart, gebruikelijk
  voor coffeeshops).
- **Geen alcohol, geen hard drugs**: huisregels verwoorden de nationale
  criteria (max. 5 gram softdrugs per persoon per dag, geen alcohol, geen
  hard drugs, respect voor de buurt).
- **Geen tracking of cookies** op de landingspagina: geen AVG-cookieconsent
  nodig. Wil je statistieken, kies dan een cookieloze/op privacy gerichte
  oplossing (Plausible of Matomo) en noteer dat in een privacyverklaring.

Checklist voor wie verder wil:

- [ ] Amsterdamse **coffeeshopvergunning** actueel houden (gemeente Amsterdam
      vereist een vergunning; controleer de vergunningsvoorschriften qua open,
      afbeeldingen en het etalage/website-beleid).
- [ ] Gedoogcriteria naleven en intern doorvertallen aan medewerkers:
      legitimatie <18, max. 5 gram, geen hard drugs, geen alcohol, geen
      actieve reclame, geen overlast.
- [ ] **Privacyverklaring** en bedrijfscontactgegevens op de hoofdsite
      aanvullen zodra daar data wordt verzameld (AVG-verplichting bij
      contactformulier/statistieken).

> **Disclaimer**: dit is geen juridisch advies. Bij twijfel laat de
> definitieve teksten checken door de gemeente Amsterdam (gedoogbeleid) of een
> jurist die bekend is met de alcohol-/drugsreclame-regels.

---

## 4. Onderhoud

- Prijzen en assortiment wijzig je uitsluitend op happydaysamsterdam.com
  (`public/menu.json` of Menu Maker, toets `M`). De landingspagina linkt
  daarnaartoe en hoeft niet mee te veranderen.
- Worden de openingstijden aangepast? Wijzig ze dan op **twee plekken** op de
  landing: in de zichtbare tabel en in de `openingHoursSpecification`
  van de JSON-LD.
- Verhuist de hoofdsite ooit naar een ander domein? Pas dan de canonical-tags
  in beide `index.html`-bestanden en de doorlinks in de JSON-LD aan.
