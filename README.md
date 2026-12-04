# Happy Days — Menukaart (web app)

Responsieve menukaart + drankenkaart van Happy Days Coffeeshop Amsterdam, ontworpen om op
iPad, TV (groot scherm) en mobiel te draaien. Neon-design uit het origineel, met een
levende WebGL-rookachtergrond.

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
opnieuw hoeft te downloaden. De grote illustratie wordt niet meer als base64 in
het HTML-document geplakt, en de zware `liquid-gl`-lib wordt alleen geladen als
het glaseffect op dat scherm echt gebruikt wordt. Wil je wél één dubbelklikbaar
bestand voor een USB-stick of `file://`, gebruik dan `npm run build`.

**Menu bewerken op Vercel:** een statische host heeft geen schrijfbare schijf, dus
`/api/menu` bestaat daar niet. De Menu Maker (toets `M`) bewaart wijzigingen
automatisch in `localStorage` van die browser. Met **⤓ Export** download je
`menu.json`; vervang daarmee `public/menu.json` en deploy opnieuw om de wijziging
voor iedereen door te voeren.

## Apparaatprofielen

Drie ingebouwde profielen, te kiezen met de URL (`?device=tv`, `?device=ipad`,
`?device=mobiel`) of via het instellingenpaneel. Zonder parameter wordt er automatisch
gedetecteerd op schermformaat en aanraakbaarheid.

| Profiel | Layout | Tekst | Auto-wissel | Achtergrond |
|---|---|---|---|---|
| `tv`     | poster (3 kolommen) | 1.15× | elke 12 s | rook |
| `ipad`   | auto (draait mee met staand/liggend) | 1.0× | elke 20 s | rook |
| `mobiel` | gestapeld | 0.95× | uit | rook + vonken |

## Bediening

- **Knoppenbalk onderin** (verdwijnt na 7 s zonder aanraking): Menukaart/Drankenkaart,
  achtergrond wisselen (rook ↔ vonken), layout wisselen, volledig scherm,
  **Menu Maker** (potlood), instellingen.
- **Instellingenpaneel**: logo 2 s ingedrukt houden (of toets `S`) — profiel, layout,
  lettergrootte, achtergrond, rook-snelheid, auto-wissel, illustratie; per apparaat
  opgeslagen in localStorage, `menu.json` blijft de standaard.
- **Sneltoetsen**: `M` Menu Maker, `S` instellingen, `F` volledig scherm,
  `←`/`→` kaart wisselen.

## Menu bewerken (Menu Maker)

De makkelijkste route: open de app en druk op **`M`** (of het **potlood-je** in de balk).
Je krijgt een editor waarin je alles wijzigt — de kaart erachter verandert meteen mee:

- **Kaarten**: naam, kaart-type, secties (naam/eenheid/kolom), items met
  naam, subtekst, prijs, kleurstip (g/o/r), 🏆, vlaggetje en kop-regel; toevoegen,
  verwijderen en herschikken (▲▼).
- **Legenda**: soorten (Sativa/Indica/Hybrid) met kleur en tekst, plus het
  "Only pure joints"-zinnetje.
- **Onderkant**: footer-regels (Instagram/e-mail).
- **Instellingen**: illustratie-bestanden en alle apparaatprofielen
  (rotatie, achtergrond, snelheid, tekstgrootte, layout).

Klaar? **💾 Opslaan** — dan wordt `public/menu.json` op schijf geschreven. Andere schermen
die op dezelfde server wijzen (bijv. de TV via `http://<lan-ip>:5173`) vullen zichzelf
direct bij; F5 is daar niet meer nodig. Tijdens bewerken staat auto-wissel stil.

Zonder opslag-server (file:// of USB-stick): **⤓ Export** downloadt `menu.json`,
**⤒ Import** leest zo'n bestand weer in.

## Prijzen en items aanpassen (handmatig)

Alles staat in **`public/menu.json`** — een overzichtelijk JSON-bestand dat je ook
rechtstrekijk in een teksteditor kunt aanpassen. Lege velden mag je weglaten.

```json
{ "name": "AMNESIA", "price": "11.00", "dot": "g", "trophy": true, "flag": "us", "sub": "(BIJSCHRIFT)" }
```

- `dot`: `"g"` groen / `"o"` oranje / `"r"` rood (leeg = geen stip)
- sectie: `{ "name": "WEED", "unit": "1.0 GR", "col": 1, "weights": [1, 2, 5] }` —
  `col` = kolom in de poster-layout (1..3), in de gestapelde layout geldt de
  documentvolgorde. `weights` zet gramkolommen naast de 1-gramprijs (zie hieronder)
- `group: true` maakt een koptekst-regel zonder prijs (bijv. COFFEE, TEA)
- `sub: "NEW!"` rendert als neon-badge in plaats van losse subtekst
- profiel-waarden (`profiles`) en footer-teksten (`footer`) staan ook in dit bestand

Aanpassen → pagina herladen. Geen rebuild nodig. (Oudere setups met alleen
`public/config.xml` blijven werken: die wordt gelezen zodra `menu.json` ontbreekt.)

- **Footer per kaart**: elke kaart heeft een eigen footer (Menu Maker → *Onderkant*).
  Leegmaken = geen footer op die kaart. Zonder eigen footer valt de kaart terug
  op de centrale footer bovenin `menu.json`.
- **Past altijd**: is een kaart te lang (bv. drankenkaart op een tv-profiel, of veel
  gramkolommen), dan schaalt de kaartinhoud automatisch terug zodat niets over de
  footer of buiten het scherm loopt.
- **Gramkolommen**: zet in de Menu Maker (of in `menu.json`) per sectie `weights`,
  bijvoorbeeld `[1, 2, 5]`. Elk item krijgt dan naast de 1-gramprijs kolommen met
  2 en 5 gram. De prijs is `prijs × gewicht`, dus zonder enige korting. Eén gewicht
  of een lege lijst = gewoon één prijs, zoals voorheen. Wil je ook 3 gram, zet dan
  `[1, 2, 3, 5]` (of klik de 3G-chip aan).

## Eigen afbeelding als illustratie

De neontekeningen uit de ontwerpfase zijn vervangen door een afbeelding-slot:

1. Zet je afbeelding in `public/`, bijvoorbeeld `illus-weed.png` (menukaart) en
   `illus-drinks.png` (drankenkaart) — PNG/WebP/JPG met transparantie werkt het mooist.
2. Vul de bestandsnaam in via de **Menu Maker** (toets `M` → *Instellingen*), of in
   `public/menu.json`:

   ```json
   "illustrations": { "weed": "illus-weed.png", "drinks": "illus-drinks.png" }
   ```

3. Herlaad. Is het bestand afwezig of fout, dan verdwijnt het slot netjes (geen kapot icoon).
   De ingebouwde afbeelding `hand-joint.png` blijft in de build beschikbaar — daarom werkt
   de meegeleverde kaart ook offline.

**Kerstthema:** staat `theme` op `kerst` (per apparaat in `menu.json` of de Sidebar), dan
vervangt een geanimeerde **kerstboom** de meegeleverde hand-joint op de weed-kaart; de
joint-rook valt dan weg. Een eigen illustratie wordt niet vervangen. De kerstlaag zelf is
uitgebreid met vallende sneeuw in drie lagen, ijskristallen langs de schermrand en sneeuw
op de kaartkoppen — allemaal in dezelfde WebGL-pass als de slingers en lampjes, dus zonder
extra canvas of bibliotheek (ook geen GSAP).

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
`ipconfig`). In deze modus is alles gewoon live te bewerken: de **Menu Maker** (toets M)
schrijft in deze servermodus zelfs direct naar `menu.json` — aanpassen → Opslaan → klaar,
geen rebuild. Hetzelfde geldt voor `npm run dev` op poort 5173.

Op een iPad: deel → "Zet op beginscherm" voor fullscreen-kiosk-gebruik.


## Bestanden

```
public/menu.json         ← ######## menudata (prijzen, secties, profielen, teksten)
public/config.xml        ← ........ legacy-config (alleen gelezen als menu.json ontbreekt)
public/logo.webp         ← ........ het neon-logo (ingekleurd bij laden)
src/App.jsx              ← ........ status: profiel, layout, kaart, rotatie, instellingen
src/components/Background.jsx      ← WebGL-rook/-vonken shader
src/components/NeonLogo.jsx        ← logo dat neon-groen ingekleurd wordt
src/components/Board.jsx          ← secties, items, prijzen
src/components/Legend.jsx          ← Sativa/Indica/Hybrid + pure-joints-weetje
src/components/Footer.jsx          ← Instagram / membership-balk
src/components/Controls.jsx        ← zwevende bedieningsbalk
src/components/SettingsPanel.jsx   ← instellingenpaneel (per apparaat)
src/components/MenuMaker.jsx       ← menu-editor (toets M) — leest/schrijft menu.json
src/components/IllusImage.jsx      ← slot voor je eigen rechter-afbeelding
src/config.js                      ← lader (menu.json → config.xml → ingebouwd) + detectie
vite.config.js                     ← bouwmodes offline/web + opslag-API (/api/menu)
vercel.json                        ← Vercel: buildcommand, output, caching, SPA-fallback
src/components/ChristmasTree.jsx   ← geanimeerde boom i.p.v. de joint in kerstthema
```

## Tips voor iPad / TV (kiosk-gebruik)

- Safari: **Delen → Zet op beginscherm** → opent fullscreen als app.
- `F` of de scherm-knop = volledig scherm (op iOS niet in Safari ondersteund; zet op
  beginscherm voor de fullscreen-ervaring).
- Het scherm blijft wakker zolang de pagina op de voorgrond staat (Wake Lock, waar
  ondersteund).
- Prijzen bijwerken terwijl de TV draait: laptop open → `M` → wijzigen → 💾 Opslaan.
  De TV (via het LAN-adres van dezelfde server) verandert vanzelf mee.
