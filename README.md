# Happy Days — menukaart

Digitale menukaart + drankenkaart voor iPad, tv en telefoen. Alles komt uit één bestand.

## Welk bestand moet ik aanpassen?

| Wat wil je wijzigen? | Bestand |
|---|---|
| Prijzen, namen, producten, categorieën, volgorde | **`public/menu.json`** → `cards` |
| Lettergrootte, layout, rotatie, achtergrond, thema, snelheid, knoppen | **`public/menu.json`** → `profiles.tv / .ipad / .mobiel` |
| Logo/illustratie, QR-code, legenda, footer | **`public/menu.json`** → `illustrations`, `legend`, `footer` |
| Deployment naar Vercel | `vercel.json` (meestal niet nodig) |

👉 **Je edit dus maar één bestand: `public/menu.json`.** Daarna pagina herladen (F5).
Er is geen beheerpaneel, geen sneltoetsen en geen 20×-klikken meer. Instellingen die
vroeger in de browser stonden, worden niet meer gebruikt.

## Snel starten

```powershell
npm install
npm run dev          # http://localhost:5173
```

Builden:

```powershell
npm run build        # één bestand: dist/index.html (offline / USB-stick)
npm run build:web    # aparte bestanden voor Vercel
npm run preview      # lokaal bekijken van de build
```

## Menu aanpassen — zo zit het in elkaar

`public/menu.json` ziet er zo uit (verkort):

```json
{
  "profiles": { "ipad": { "theme": "dark", "textScale": 1.5 } },
  "legend": { "strains": [], "note": "Only pure joints..." },
  "illustrations": { "weed": "hand-joint.png", "qr": "qr-review.jpg" },
  "cards": [
    {
      "id": "menu",
      "label": "Menukaart",
      "type": "weed",
      "sections": [
        {
          "name": "WEED",
          "unit": "1.0 GR",
          "col": 1,
          "weights": [1, 2, 5],
          "items": [
            { "name": "AMNESIA", "price": "11.00", "dot": "g", "sub": "", "trophy": false }
          ]
        }
      ]
    }
  ],
  "footer": { "socials": [] }
}
```

**Kaarten en categorieën**

- `cards` = de kaarten. Elke kaart heeft een eigen `sections`-lijst: dat zijn de
  categorieën (WEED, HASH, EDIBLES, PRE-ROLLED JOINTS, JUICES, COFFEE, …).
- Zet categorieën in de gewenste volgorde; in de poster-layout bepaalt `col` (1/2/3)
  in welke kolom ze staan. In de gestapelde layout telt de volgorde in het bestand.
- `colWidths: [1, 1, 1]` op een kaart = gelijke kolombreedtes.

**Productregels**

```json
{ "name": "AMNESIA", "price": "11.00", "dot": "g", "sub": "NEW!", "trophy": true, "flag": "us" }
```

- `dot`: `g` = groen, `o` = oranje, `r` = rood, leeg = geen stip
- `sub`: tekst eronder; `"NEW!"` wordt een neon-badge
- `trophy`: 🏆 erbij · `flag`: `"us"` = vlaggetje
- `group: true`: koptekst zonder prijs (bijv. COFFEE, TEA)
- `weights: [1, 2, 5]` op een categorie = extra prijskolommen voor 2 en 5 gram
  (prijs × gewicht). Leeg = één prijs.

Lege velden mag je weglaten. Na aanpassen: herladen. Voor de offline single-file:
`npm run build` opnieuw draaien.

## Instellingen (`profiles`)

Drie profielen: `tv`, `ipad`, `mobiel`. Kies met `?device=tv` in de URL of laat de app
het automatisch detecteren.

Deze kun je per profiel zetten in `public/menu.json`:

| Veld | Betekenis |
|---|---|
| `layout` | `auto`, `poster`, `board` of `portrait` |
| `textScale` | schaal van de kaarttekst |
| `rotationSeconds` | seconden tot wisselen tussen kaarten (`0` = uit) |
| `background` | `smoke` of `particles` |
| `bgSpeed`, `bgGain`, `smokeIntensity` | snelheid/sterkte van rook en vonken |
| `theme` | `dark` of `kerst` |
| `calm` | rustige, bijna statische weergave |
| `perfMode` | `full`, `balanced` of `light` (zuinig) |
| `showMenuButton`, `menuButtonLabel`, `menuButtonColor`, `menuButtonSize` | grote wisselknop rechtsonder |
| `showIllustration`, `illustrations` | afbeelding rechtsonder |
| `showProductInfo` | klik op een product opent uitleg |
| `liquidGlass`, `menuFx`, `fxGlow` | glas- en neon-effecten |
| `clouds`, `cloudSpeed`, `cloudDensity`, `cloudTint` | wolkenlaag (`off`/`band`/`full`) |
| `hueShift`, `saturation` | kleurstelling van de kaart |
| `qrScale`, `qrTitle`, `footerTextScale` | QR-code en footer |

Ontbrekende velden krijgen automatisch een standaardwaarde.

## Traag op tablet of tv?

Standaard staan `tv` en `ipad` op `perfMode: "light"` — dat is al de zuinigste stand:
28 fps, lagere resoluties en geen zware CSS-lagen. Extra knoppen voor snelheid:

- `liquidGlass: false` + `menuFx: true` (nu de standaard): de dure WebGL-lens
  vervangen door de goedkopere glas-platen. Vrijwel hetzelfde uiterlijk.
- `bgSpeed` omlaag (bijv. `1` i.p.v. `4`) — verandert alleen de snelheid van de rook,
  niet de kwaliteit.
- `menuFx` (nu standaard uit), `showIllustration: false`, `calm: true` — steeds minder lagen.
- `clouds: "off"` (al de standaard) houdt de wolkenlaag uit.

De JS/CSS zijn al geminified; de tijd gaat niet naar download maar naar de
WebGL-shaders en compositing. Daarom helpen bovenstaande instellingen, niet
"nog kleiner minifyen".

## Seizoenen

- **1 t/m 30 december — kerst:** sneeuw, ijs, slingers, lampjes en een geanimeerde
  kerstboom in plaats van de hand-joint.
- **31 december t/m 2 januari — Happy New Year:** alle kerstversiering is weg; er
  staat een gouden *Happy New Year*-banner en op de achtergrond schiet vuurwerk
  (via [`fireworks-js`](https://fireworks.js.org/)).
- **Daarbuiten:** `theme` uit `menu.json` (`dark`, `kerst` of `newyear`).

Een kiosk die doorloopt schakelt elke minuut opnieuw, dus ook om middernacht.

## Deployen naar Vercel

1. Repo op GitHub zetten en in Vercel importeren.
2. `vercel.json` doet de rest: `npm run build:web`, outputmap `dist/`.
3. Deployen. Wijzigen = `public/menu.json` aanpassen + opnieuw deployen.

Let op: Vercel Hobby blokkeert commits waarvan het auteur-e-mailadres niet bij het
Vercel-account hoort. Zet `git config user.email` op het Vercel-e-mailadres als een
deploy daarom wordt geweigerd.

## Offline

`npm run build` maakt één bestand: `dist/index.html`. Dubbelklikken werkt op elke PC;
de ingebouwde menudata komt uit `public/menu.json` ten tijde van de build. Via
`npm run preview` draait hij ook op je netwerk (`http://<ip>:4173`).

## Bestanden (kort)

```
public/menu.json   ← ⭐ het enige bestand dat je normaal aanpast
public/logo.webp   ← logo
public/config.xml  ← oude backup-config (alleen zonder menu.json)
src/               ← code (o.a. ChristmasTree.jsx, Fireworks.jsx)
vercel.json        ← Vercel-instellingen
```
