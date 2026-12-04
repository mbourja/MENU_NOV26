# Happy Days — Menukaart (web app)

Responsieve menukaart + drankenkaart van Happy Days Coffeeshop Amsterdam, ontworpen om op
iPad, TV (groot scherm) en mobiel te draaien. Neon-design uit het origineel, met een
levende WebGL-rookachtergrond.

**Alle instellingen staan in `public/menu.json`.** Er is geen beheerpaneel, geen
sneltoetsen en geen 20×-klikken meer; de app leest alleen de configuratie.

## Starten (ontwikkelen / gebruiken)

```powershell
npm install        # één keer
npm run dev        # server op http://localhost:5173
```

Op een ander apparaat (iPad/TV/mobiel) in hetzelfde wifi-netwerk: `npm run dev` laat het
LAN-adres zien, bijvoorbeeld `http://192.168.1.50:5173` — open dat in de browser van dat
apparaat.

Productie-build — twee modes, zelfde styling en functionaliteit:

```powershell
npm run build       # offline: één bestand dist/index.html (USB-stick, file://)
npm run build:web   # web/Vercel: aparte gehashte assets in dist/
npm run preview     # serveert dist/ op het netwerk
```

> Let op: open de app via `http://...` (niet via `file://…`), anders kan `menu.json` niet
> geladen worden (browserbeveiliging). De app vangt dat af met een ingebouwde kopie van de
> configuratie (bij de build automatisch uit `menu.json` gehaald), maar de server-route is
> de bedoelde manier.

## Deployen naar Vercel

1. Zet de repo op GitHub/GitLab en importeer hem in Vercel.
2. `vercel.json` regelt de rest: framework `vite`, buildcommand `npm run build:web`,
   outputmap `dist/`. Geen environment variables nodig.
3. Klik **Deploy** — daarna staat de kaart op je `*.vercel.app`-domein (eigen domein
   of `vercel --prod` werkt uiteraard ook).

De web-build is de snelle variant voor het web: JS, CSS, fonts en afbeeldingen zijn
aparte bestanden met een hash in de naam. Die mogen lang gecachet worden (zie de
`Cache-Control`-header in `vercel.json`), zodat een volgend bezoek bijna niets
opnieuw hoeft te downloaden. De grote illustratie wordt niet als base64 in het
HTML-document geplakt, en de zware `liquid-gl`-lib wordt alleen geladen als het
glaseffect op dat scherm echt gebruikt wordt. Wil je wél één dubbelklikbaar bestand
voor een USB-stick of `file://`, gebruik dan `npm run build`.

**Wijzigen op Vercel:** een statische host heeft geen schrijfbare schijf. Pas
`public/menu.json` in de repo aan en deploy opnieuw. Er is geen browser-opslag meer
waar een wijziging "achterblijft" — wat in `menu.json` staat, is wat iedereen ziet.

## Configuratie — alles in menu.json

`public/menu.json` is de enige bron van waarheid. Alles wat vroeger via het
instellingenpaneel of `localStorage` ging, staat nu onder `profiles.<apparaat>`:

```json
{
  "profiles": {
    "ipad": {
      "layout": "auto",
      "textScale": 1,
      "rotationSeconds": 20,
      "background": "smoke",
      "bgSpeed": 1,
      "bgGain": 1,
      "showIllustration": true,
      "showMenuButton": true,
      "menuButtonLabel": "",
      "menuButtonColor": "neon",
      "menuButtonSize": 1.5,
      "qrScale": 1,
      "qrTitle": "",
      "footerTextScale": 1,
      "showProductInfo": true,
      "menuFx": true,
      "liquidGlass": true,
      "perfMode": "balanced",
      "fxGlow": 1,
      "smokeIntensity": 1,
      "calm": false,
      "clouds": "off",
      "cloudSpeed": 1,
      "cloudDensity": 1,
      "cloudTint": "#8fe07a",
      "theme": "dark",
      "xmasWeight": 1,
      "hueShift": 0,
      "saturation": 1
    }
  }
}
```

- `layout`: `auto`, `poster`, `board` of `portrait`
- `background`: `smoke` of `particles`
- `perfMode`: `full` (alles), `balanced` (standaard) of `light` (zuinig, voor tv/tablet)
- `theme`: `dark` of `kerst` (slingers, lampjes, sneeuw, ijs en de geanimeerde boom).
  **Van 1 december t/m 1 januari is het kerstthema automatisch actief**, ook als hier
  `dark` staat. Buiten die periode geldt deze instelling; `kerst` kan dus ook bewust
  het hele jaar aan blijven.
- `calm`: zet de zware animaties op een rustige, statische stand
- `menuButtonColor`: `neon`, `wit`, `rood`, `oranje`, `blauw` of `paars`
- `showMenuButton`: toon/verberg de grote wisselknop rechtsonder
- `showProductInfo`: klik op een menuregel opent de cultivar-uitleg

Ontbrekende velden krijgen automatisch een standaardwaarde (`normalizeMenu`), dus je
hoeft alleen te zetten wat je wilt afwijken. Na aanpassen: pagina herladen. Voor de
offline single-file build: opnieuw bouwen.

Instellingen die vroeger in `hd.overrides.v1`, `hd.menu.local` of `hd.device` stonden,
worden niet meer gelezen — verplaats ze naar `menu.json`.

## Apparaatprofielen

Drie profielen: `tv`, `ipad` en `mobiel`. Kies er een met de URL (`?device=tv`,
`?device=ipad`, `?device=mobiel`) of laat de app het automatisch detecteren op
schermformaat en aanraakbaarheid. De waarden van elk profiel staan in `menu.json`.

| Profiel | Layout | Tekst | Auto-wissel | Achtergrond |
|---|---|---|---|---|
| `tv`     | poster (3 kolommen) | 1.15× | elke 12 s | rook |
| `ipad`   | auto (draait mee met staand/liggend) | 1.0× | elke 20 s | rook |
| `mobiel` | gestapeld | 0.95× | uit | rook + vonken |

## Bediening

Er is geen beheer-UI meer. De enige knop op het scherm is de grote **wisselknop**
rechtsonder (Show drinks menu ↔ Show weed menu), aan/uit via `showMenuButton` in
`menu.json`. Volledig scherm doe je met de browser zelf (F11 of iOS: "Zet op
beginscherm").

## Prijzen en items aanpassen

Alles staat in **`public/menu.json`** — een overzichtelijk JSON-bestand dat je ook
rechtstreeks in een teksteditor kunt aanpassen. Lege velden mag je weglaten.

```json
{ "name": "AMNESIA", "price": "11.00", "dot": "g", "trophy": true, "flag": "us", "sub": "(BIJSCHRIFT)" }
```

- `dot`: `"g"` groen / `"o"` oranje / `"r"` rood (leeg = geen stip)
- sectie: `{ "name": "WEED", "unit": "1.0 GR", "col": 1, "weights": [1, 2, 5] }` —
  `col` = kolom in de poster-layout (1..3), in de gestapelde layout geldt de
  documentvolgorde. `weights` zet gramkolommen naast de 1-gramprijs
- `group: true` maakt een koptekst-regel zonder prijs (bijv. COFFEE, TEA)
- `sub: "NEW!"` rendert als neon-badge in plaats van losse subtekst
- footer-teksten (`footer`) staan ook in dit bestand; een kaart kan een eigen
  `footer` hebben, anders valt hij terug op de centrale footer

Aanpassen → pagina herladen. Geen rebuild nodig. (Oudere setups met alleen
`public/config.xml` blijven werken: die wordt gelezen zodra `menu.json` ontbreekt.)

- **Past altijd**: is een kaart te lang (bv. drankenkaart op een tv-profiel, of veel
  gramkolommen), dan schaalt de kaartinhoud automatisch terug zodat niets over de
  footer of buiten het scherm loopt.
- **Gramkolommen**: zet per sectie `weights`, bijvoorbeeld `[1, 2, 5]`. Elk item
  krijgt dan naast de 1-gramprijs kolommen met 2 en 5 gram. De prijs is
  `prijs × gewicht`, zonder korting. Eén gewicht of een lege lijst = één prijs.

## Eigen afbeelding als illustratie

1. Zet je afbeelding in `public/`, bijvoorbeeld `illus-weed.png` (menukaart) en
   `illus-drinks.png` (drankenkaart) — PNG/WebP/JPG met transparantie werkt het mooist.
2. Vul de bestandsnaam in `public/menu.json` in:

   ```json
   "illustrations": { "weed": "illus-weed.png", "drinks": "illus-drinks.png" }
   ```

3. Herlaad. Is het bestand afwezig of fout, dan verdwijnt het slot netjes (geen kapot
   icoon). De ingebouwde afbeelding `hand-joint.png` blijft in de build beschikbaar —
   daarom werkt de meegeleverde kaart ook offline.

**Kerstthema:** in december en op 1 januari (of als `theme` op `kerst` staat), dan
vervangt een geanimeerde **kerstboom**
de meegeleverde hand-joint op de weed-kaart; de joint-rook valt dan weg. Een eigen
illustratie wordt niet vervangen. De kerstlaag heeft vallende sneeuw in drie lagen,
ijskristallen langs de schermrand en sneeuw op de kaartkoppen — allemaal in dezelfde
WebGL-pass als de slingers en lampjes, dus zonder extra canvas of bibliotheek (ook
geen GSAP).

## URL-parameters

- `?device=tv|ipad|mobiel` — forceer een profiel
- `?rot=<seconden>` — auto-wissel-interval overschrijven (bijv. `?rot=0` om stil te houden, `?rot=30` voor rustig tempo)

## Offline gebruiken (zonder internet)

De build is volledig zelfvoorzienend — fonts, logo én een ingebouwde kopie van de
menudata zitten in het bestand. Twee manieren:

### 1. Eén bestand, nergens aan geslagen (USB-stick, e-mail, iPad-bestanden)
`npm run build` maakt **één bestand**: `dist/index.html`. Dat kun je:
- dubbelklikken op elke PC (`file://`),
- naar een iPad sturen en openen uit de Bestanden-app,
- meegeven op een USB-stick.

> Let op: rechtstreeks geopend van schijf leest de app de ingebouwde menudata
> (browsers blokkeren het uitlezen van `menu.json` vanaf `file://`). Die ingebouwde
> kopie wordt bij `npm run build` automatisch uit `public/menu.json` gehaald — dus
> wijzigen → opnieuw bouwen → het nieuwe `dist/index.html` bevat de nieuwe kaart.

### 2. Via je eigen netwerk (ook zonder internet, wél een router)
Op een PC in hetzelfde netwerk:

```
npm run build
npm run preview
```

Daarna open je op de iPad/TV: `http://<ip-van-deze-pc>:4173` (IP zie je met
`ipconfig`). Wijzigingen in `public/menu.json` worden na een herlaad zichtbaar.

Op een iPad: deel → "Zet op beginscherm" voor fullscreen-kiosk-gebruik.

## Bestanden

```
public/menu.json         ← enige bron: prijzen, secties, profielen, teksten
public/config.xml        ← legacy-config (alleen gelezen als menu.json ontbreekt)
public/logo.webp         ← het neon-logo (ingekleurd bij laden)
src/App.jsx              ← status: profiel, layout, kaart, rotatie
src/components/Background.jsx      ← WebGL-rook/-vonken shader
src/components/NeonLogo.jsx        ← logo dat neon-groen ingekleurd wordt
src/components/Board.jsx           ← secties, items, prijzen
src/components/Legend.jsx          ← Sativa/Indica/Hybrid + pure-joints-weetje
src/components/Footer.jsx          ← Instagram / membership-balk
src/components/IllusImage.jsx      ← slot voor je eigen rechter-afbeelding
src/components/ChristmasTree.jsx   ← geanimeerde boom i.p.v. de joint in kerstthema
src/config.js                      ← lader (menu.json → config.xml → ingebouwd) + detectie
vite.config.js                     ← bouwmodes offline/web + API (/api/menu)
vercel.json                        ← Vercel: buildcommand, output, caching, SPA-fallback
```

## Tips voor iPad / TV (kiosk-gebruik)

- Safari: **Delen → Zet op beginscherm** → opent fullscreen als app.
- Volledig scherm: F11 op desktop; op iOS via "Zet op beginscherm".
- Het scherm blijft wakker zolang de pagina op de voorgrond staat (Wake Lock, waar
  ondersteund).
- Prijzen bijwerken terwijl de TV draait: `public/menu.json` aanpassen, pagina
  herladen. Staat de TV op dezelfde `npm run dev`/`preview`-server, dan kun je een
  externe editor ook via `POST /api/menu` schrijven; de TV laadt dan zelf opnieuw.
