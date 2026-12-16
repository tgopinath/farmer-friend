# FarmerFriend (விவசாயி நண்பன்)

FarmerFriend is one farm app for Indian smallholders, in English and Tamil. Since November 2026 it combines three apps that used to be separate: FarmerFriend (crops, seasons and organic inputs), Water Manager (irrigation and borewell recharge) and Solar Dry House (drying produce). Livestock and farm books were part of it for ten days and moved back to the standalone Farm Manager app on 30 November 2026; Today links to it. The home screen, "Today on your farm", puts the weather and one ranked "Needs attention" list from every section on one page. The design and engineering idea is "a trustworthy reference that works on a cheap phone": hand-written, fact-checked data shipped as plain script files, no build step, an offline service worker, one shared place, weather fetch and farm profile, and small server routes only where a key or shared storage is needed.

| Platforms | Stack | Data | Hosting |
|---|---|---|---|
| Web PWA, Android app (Capacitor shell with native location), iPhone app (SwiftUI shell with native location) | Plain HTML, CSS and classic scripts; two Vercel Functions; Kolam tokens | Hand-written crop, recipe, drying and recharge data, Open-Meteo, iNaturalist, Wikipedia, YouTube, Vercel Blob | Vercel (farmerfriend.vercel.app), APK on GitHub Releases |

## System architecture

The app is a single page (`index.html`) that loads classic `<script>` files in order: photo and media lists, crop, recipe, water and drying data, the source list, Tamil translations, interface text (`i18n.js`, `i18n-more.js`), the pure logic modules in `lib/`, then `app.js`, the shared pieces in `ui.js`, one view file per new section and `boot.js`. Each data file sets a global, and the views read them. Server code lives in `api/`: the admin-plant endpoints (Vercel Blob).

```mermaid
flowchart TB
  subgraph Shells["Native shells"]
    And["Android: Capacitor 8 shell<br>+ Geolocation plugin"]
    IOS["iPhone: SwiftUI WKWebView shell<br>+ CoreLocation geo bridge"]
  end
  subgraph Client["Browser or app web view"]
    Core["app.js<br>router, Crops, Seasons, Organic, Sources"]
    Today["views-today.js<br>Today on your farm"]
    Sec["views-water.js,<br>views-dry.js"]
    UI["ui.js<br>one weather fetch, one farm profile,<br>sub-navigation, forms, undo"]
    Lib["lib/: wx, water, dry,<br>attention, farmstore"]
    Data["Data scripts: 78 crops, 10 inputs,<br>58 drying materials, recharge guide,<br>sources, Tamil text"]
    Kits["Kolam M3 and iOS kits<br>active only inside the apps"]
  end
  subgraph State["On the device"]
    LS["localStorage ff.* keys<br>language, place, weather, farm profile"]
    SW["Service worker caches<br>app shell, crop and drying photos"]
  end
  subgraph Vercel["Vercel"]
    API["api/plants.js, api/upload.js"]
    Blob["Vercel Blob<br>plants.json, photos"]
  end
  subgraph APIs["Public services"]
    OM["Open-Meteo forecast,<br>past days and geocoding"]
    INat["iNaturalist, Wikipedia"]
  end
  Shells -->|"load the live site"| Client
  Core --> Today
  Core --> Sec
  Today --> UI
  Sec --> UI
  UI --> Lib
  Core --> Data
  Core --> Kits
  Client <--> State
  Core -->|"GET plants"| API
  API <--> Blob
  UI --> OM
  Core --> INat
```

*All farming knowledge ships with the page; the network is only needed for weather, any-plant search, videos, and admin-added plants.*

## Main user flow

The core job is "tell me what to do on my farm today". The home screen shows the date, the weather with farm advice, one ranked list of what needs attention across Water, Drying and Crops (a stressed field, a field to water today, rain on the way, a good drying day, crops to sow), a glance at each section, this month's sowing and harvest, and one small link to Farm Manager for livestock and farm accounts. Every item has one action button that opens the right screen.

```mermaid
flowchart TD
  S(["Open FarmerFriend"]) --> T["Today on your farm: weather, advice,<br>Needs attention from every section"]
  T --> P{"Place set?"}
  P -->|"Search a town, or Use my location<br>(native location in the apps)"| W["One forecast for the whole app"]
  P -->|"Default, Chennai"| W
  T --> C["Crops & seasons: 78 crops,<br>12-month calendar, crop pages"]
  C --> O["Organic inputs: 10 recipes<br>with a field-size calculator"]
  T --> Wa["Water: fields to water today,<br>soil water chart, rain and recharge, use"]
  T --> Dr["Drying: today's drying weather,<br>58 materials, batch plan, guide"]
  T -.-> FM["Farm Manager (separate app):<br>livestock and farm accounts"]
  T --> Set["Settings: sample farm or empty farm,<br>backup and restore, language"]
```

*There are five sections (Dashboard, Crops, Water, Drying, Help); Organic inputs, Seasons and the Crop doctor sit inside Crops, and Schemes, Market prices, Ask an expert and Buy inputs inside Help. On wide web screens they form a left sidebar: the open section lists its own pages under its name, and the profile, place and Settings sit at the bottom (from 861 to 1180 px it narrows to an icon rail). Phones keep the bottom tab bar, and the Android and iOS apps keep their native bars. The English and தமிழ் switch lives in Settings and works on every screen, and every tab label fits in Tamil in the Material 3 and iOS tab bars (`tools/smoke.mjs` fails on a clipped label). Profile (`#/profile`) is a guest login for now: name, farm name and village kept in localStorage (`ff.profile`); sign-in will come later.*

## Data flow and state

### One weather fetch

`lib/wx.js` asks Open-Meteo once per place for current weather, 30 past days (for the soil water balance) and 16 days ahead (for advice and drying dates). Today, Water and Drying all read the same reply, cached for an hour.

```mermaid
sequenceDiagram
  participant F as Farmer
  participant A as app.js
  participant L as localStorage
  participant M as Open-Meteo
  F->>A: Open Today
  A->>L: Read ff.place, default Chennai
  A->>L: Read ff.wx for this latitude and longitude
  alt Cached reply younger than 30 minutes
    L-->>A: Cached forecast
  else Older or missing
    A->>M: Current weather and 5-day daily forecast
    M-->>A: Temperature, humidity, wind, rain chance and amount
    A->>L: Save the reply with a time stamp
  end
  A->>A: farmAdvice rules on rain, wind, heat, cold and humidity
  A-->>F: Weather card, 5-day strip and up to three tips
```

*The rules are simple thresholds, for example a 60 percent rain chance or 10 mm over two days means "hold off spraying and manure, clear field drains", and 36 degrees or more is a heat warning. If the request fails and there is no cache, the card says so.*

### Language switching

English data is cloned once at start-up (`BASE`). Switching to Tamil copies the Tamil text from `data-ta-*.js` over the same `CROPS` and `COMPOSTS` objects, so every view keeps reading one data shape. Numbers stay in the English source: `tools/check-ta.mjs` checks that every Tamil string carries the same numbers, so doses and the calculator never drift.

### Admin-added plants

```mermaid
sequenceDiagram
  participant Ad as Admin
  participant AH as admin.html
  participant P as api/plants.js
  participant U as api/upload.js
  participant B as Vercel Blob
  participant App as app.js
  Ad->>AH: Sign in with user name and password
  AH->>P: POST login with Basic auth
  P-->>AH: ok, or 401 after an 800 ms delay
  Ad->>AH: Fill in a plant and pick a photo
  AH->>U: POST resized photo bytes
  U->>B: Store photos/name.jpg
  AH->>P: POST save with the plant
  P->>P: Keep known fields, trim, validate months and seasons
  P->>B: Overwrite plants.json
  App->>P: GET plants on every app start
  P-->>App: Plant list, cached 30 s at the edge
  App->>App: Merge into CROPS, marked Added by admin
```

*The admin credentials are checked against two environment variables, `ADMIN_USER` and `ADMIN_PASSWORD`, set only in the Vercel project. The browser keeps the encoded credentials in `sessionStorage` for that tab only.*

### Water: daily soil water balance

`lib/water.js` (from Water Manager) runs an FAO-56 single crop coefficient balance per field: reference evapotranspiration from the forecast, a crop coefficient for the crop's stage, effective rain, and the field's last watering. The result is one status per field (water now, water today, hold for rain, fine) with litres and pump hours, and the 7-day chart on the field page. Rain and recharge turns the forecast into a catchment estimate and the before-rain checklist for the borewell recharge pit.

### Drying: ready dates from the forecast

`lib/dry.js` (from Solar Dry House) converts moisture to a dry-weight basis, follows each material's drying curve to the target moisture (3 percent by default, or the safe storage level when 3 percent is out of reach), and adds up day factors from the forecast (sun, humidity, cloud and the estimated inside temperature of the dry house) to give a ready date and the best morning to load. The batch plan gives water to remove, dried weight, tray area and days.

### Today on your farm: Needs attention

`lib/attention.js` merges Water, Drying and Crops items into one list with four levels: act now, today, this week, information. A stressed field ranks first, a field to water today with "today", rain on the way with "this week", and a good drying day or crops to sow come last.

### Where state lives

| Store | Key or name | What it holds |
|---|---|---|
| localStorage | `ff.lang` | English or Tamil |
| localStorage | `ff.place` | Chosen place or "My farm" from GPS (rounded to 3 decimals) |
| localStorage | `ff.wx.<lat>,<lon>` | Last forecast for that place, with a time stamp |
| localStorage | `ff.area` | Last field size and unit in the calculator |
| localStorage | `ff.farm` | The one farm profile: fields, water sources, watering logs and catchments (sample farm until the farmer starts an empty one; backup and restore in Settings). Livestock records saved before the 30 Nov 2026 split stay in the object untouched and unused |
| localStorage | `ff.dryTarget`, `ff.dryArea` | Drying target moisture and tray area |
| localStorage | `ff.customPlants` | Last admin plant list, so it shows offline |
| sessionStorage | `ffAdmin` | Admin sign-in for the current tab |
| Cache Storage | `ff-shell-v16-help`, `ff-img-v2` | Every app and data file (precached on install), fonts and Kolam kits; local crop and recipe photos (warmed in the background from `sw-assets.js`), drying and iNaturalist photos as seen. `/api/` is never cached |
| Vercel Blob | `plants.json`, `photos/*` | Admin-added plants and their photos |

## Key modules

| File / module | Responsibility |
|---|---|
| `index.html` | Header with place and language buttons, tabs, the place sheet and photo lightbox dialogs, loads every script |
| `app.js` | Hash router, Seasons calendar, Crops, crop page, Organic, recipe page with calculator, sources report, any-plant search, admin-plant merge, Android and iOS app modes (tab bar, top bar, Back targets) |
| `views-today.js` | Today on your farm: weather, advice, Needs attention, section glance, sow and harvest now |
| `views-water.js`, `views-dry.js` | Water and Drying sections, each with its own sub-navigation |
| `ui.js`, `boot.js` | Shared weather and farm profile, number and date formatting per language, sub-navigation, form dialog, undo toast; start-up |
| `lib/wx.js`, `lib/water.js`, `lib/dry.js`, `lib/attention.js`, `lib/farmstore.js` | Pure logic, tested in `tests/lib.test.mjs` |
| `data-water.js`, `data-dry.js`, `data-ta-water.js`, `data-ta-dry.js`, `i18n-more.js` | Recharge guide, 58 drying materials and the new sections' text in English and Tamil |
| `geo-bridge.js` | Inside the Android app, answers `navigator.geolocation` with Capacitor's Geolocation plugin |
| `data-crops.js`, `data-crops-more-1..4.js` | 30 original crops plus 48 added later: seasons, sowing and harvest months, soil, water, spacing, seed rate, yield, steps, pests, tips |
| `data-compost.js` | 10 organic inputs (vermicompost, NADEP, pit compost, Jeevamrutham, Beejamrutham, Panchagavya, Neemastra, fish amino acid, green manure, waste decomposer) with batch size, dose and ingredients |
| `data-ta-crops-1/2.js`, `data-ta-compost.js`, `i18n.js`, `captions-ta.js` | Tamil crop and recipe text, interface text in both languages, Tamil photo captions |
| `sources.js` | References per crop and input (TNAU, ICAR, NHB, MANAGE, state departments) and the fact-check report |
| `images.js`, `images-local.js`, `media*.js`, `videos*.js` | Main photo per crop, local thumbnails, gallery and pest photos, vetted YouTube videos |
| `api/_store.js`, `api/plants.js`, `api/upload.js` | Blob read and write, Basic-auth check with constant-time compare, plant validation, photo upload (JPEG, PNG or WebP, up to 4 MB) |
| `sw.js`, `sw-assets.js` | Precaches every app and data file; network first with cache fallback (ignoring query strings, index.html for any page); cache first for images; warms the 88 local crop and recipe photos |
| `data-help.js`, `lib/doctor.js`, `views-help.js` | Help section (schemes with sources and a checked-on date, price links, helplines, input sources), the Crop doctor (each crop's sourced pests sorted by symptom) and WhatsApp sharing |
| `tools/` | `check-crops.mjs` and `check-ta.mjs` validate data; `fetch-images.mjs` and `local-thumbs.mjs` pin and copy photos; `captions.mjs` lists missing Tamil captions; `shots.mjs` takes portfolio screenshots; `smoke.mjs` opens every screen in English and Tamil, at 390 and 1440 px, in the web, Android and iOS looks, and fails on console errors, sideways overflow or clipped tab labels |

### The calculator

Each recipe has a batch (for example 200 litres of Jeevamrutham) and a dose per acre. The farmer types a field size in acres, cents or hectares; the app works out the total dose, how many batches to make, and scales every ingredient that has a number, except fixed ones like a starter handful or a base layer.

```mermaid
flowchart LR
  In["Field size + unit"] --> Ac["Convert to acres<br>cent 0.01, hectare 2.471"]
  Ac --> Need["Need = dose per acre x acres"]
  Need --> Same{"Batch and dose<br>in the same unit?"}
  Same -->|"Yes"| F["Factor = need / batch size<br>batches = round up"]
  Same -->|"No"| F2["Factor = acres"]
  F --> Sc["Scale numeric ingredients,<br>skip fixed ones"]
  F2 --> Sc
  Sc --> Show["Total, batches,<br>scaled ingredient table"]
```

## Platforms

### Web and PWA

The website uses Kolam design tokens (`kolam/tokens.css`, Lato with Noto Sans Tamil) with FarmerFriend's own styles on top. It installs as a PWA from `manifest.json` and keeps working offline after the first visit.

### Android app

A Capacitor 8 remote shell in `android-wrappers/farmer-friend` (app id `com.gopinath.farmerfriend`) that loads https://farmerfriend.vercel.app with the Capacitor Geolocation plugin and fine and coarse location permissions; `geo-bridge.js` routes the page's location requests to it, so Water and Drying use the device's location. Inside it the Kolam M3 kit sets `html.k-android`; `app.js` adds a Material 3 top app bar with place and language actions, a navigation bar (Today, Crops, Water, Drying, Farm) and Back targets for detail pages.

### iPhone app

A SwiftUI `WKWebView` shell in `FarmerFriend-iOS` from the Kolam iOS template: `FarmerFriend-iOS` in the user agent, inline media, edge-swipe back, outside links in `SFSafariViewController`, haptics from the page, a native offline screen, and a CoreLocation geo bridge (the same as Solar Dry House's) that answers `navigator.geolocation` with one iOS permission prompt. The Kolam iOS kit sets `html.k-ios`; `app.js` sets large titles on the five tabs and Back plus a centred title on detail pages.

## Data sources and APIs

| Source | Used for | Licence / key |
|---|---|---|
| Hand-written data | Crops, seasons, recipes, doses, steps and tips | Written from TNAU, ICAR, NHB and Government of India guides; checked as described below |
| Open-Meteo | Forecast, 30 past days, radiation and place search | Free, no key |
| FAO-56 method, Water Manager and Solar Dry House data | Soil water balance, recharge guidance, drying figures (typical guide values) | Hand-written, carried over from the source apps |
| iNaturalist | Crop photos (pinned), gallery and pest photos, any-plant search and pages | Free, no key; photo licences and credits shown |
| Wikimedia Commons | Hand-picked produce photos where iNaturalist showed wild plants | Free; credited |
| Wikipedia (en, ta) | Summaries for any-plant pages, Tamil search through language links | Free, no key |
| YouTube | Vetted "how to" videos, embedded from youtube-nocookie.com only when tapped | Free embeds |
| Vercel Blob | Admin-added plants and photos | Vercel project storage |
| data.gov.in (Agmarknet) | Today's mandi prices, through `api/mandi.js` | Free, key `DATA_GOV_IN_KEY` on the server |
| Google Gemini API | Ask AI answers, through `api/ask.js` | Key `GEMINI_API_KEY` on the server |
| Firestore (gopinath-apps) | Moderated community board, `ff_` collections | Public web config from `api/fbconfig.js`; access by `firebase/ff.rules` |

The original 30 crops and 10 inputs were fact-checked claim by claim: 506 claims, 312 correct, 112 approximately right, 20 wrong (all fixed) and 62 that could not be verified. The report is in the app at `#/sources`. The 48 later crops carry their own source links but were not part of that count.

## Offline, performance, privacy and accessibility

- **Offline:** every app and data file is cached on install, and the local crop and recipe photos right after; `tools/offline.mjs` stops the local server and opens 22 screens in both languages. App files are fetched from the network first and fall back to the cache, so updates show at once when online; images are served from the cache first.
- **Speed:** crop grid thumbnails are local 420 px copies in `img/crops`, because Wikimedia rate-limits bursts of hot-linked images. Videos load only when tapped (a thumbnail first, then the embed).
- **Privacy:** no accounts for farmers and no analytics. The farmer's location and farm profile are stored only on the device; the location is rounded and sent only to Open-Meteo.
- **Admin security:** Basic auth over HTTPS, constant-time comparison of hashed values, an 800 ms delay on a wrong password, and strict field cleaning on the server.
- **Accessibility:** semantic dialogs for the place sheet and lightbox, `aria-label`s that follow the language, the forecast strip labelled for screen readers, and Tamil text marked with `lang` so it gets the Tamil font.

## Build and deploy

There is no build step. The GitHub repository is connected to Vercel, so a push to `main` deploys production. The Android APK and the iPhone app are thin shells, so they pick up web changes without a rebuild.

```mermaid
flowchart LR
  Dev["All pets/farmer-friend"] --> Check["node --test tests/*.mjs<br>check-crops, check-ta, smoke"]
  Check --> GH["git push to main<br>tgopinath/farmer-friend"]
  GH --> V["Vercel build:<br>static files + api functions"]
  V --> Live["farmerfriend.vercel.app"]
  Live --> AndS["Android shell"]
  Live --> IOSS["iOS shell"]
  AndS --> APK["gradlew assembleDebug<br>farmer-friend.apk on release v1.0.0"]
  IOSS --> X["xcodebuild, simulator or device"]
```

*The only runtime dependency is `@vercel/blob`, for the admin API functions.*

## Known limits and next steps

- The farm profile lives on one device; there is no sync between phones yet. Backup and restore is a JSON file from Settings.
- Water and drying figures are typical guide values, not measurements from the farmer's own field or dryer.
- Advice rules are general thresholds, not crop-specific; the app says so and points farmers to their local KVK.
- Climate figures make up most of the 62 unverified claims, and the 48 later crops have not had the same claim-by-claim check.
- Admin plants are stored as one JSON file, which is fine for a handful of editors but has no edit history or conflict handling.
- The APK is a debug build, installed by side-loading.
- Market prices are links to Agmarknet, e-NAM and Uzhavar Sandhai pages, because the data.gov.in price API needs a key that cannot be kept secret in a public web app. The Crop doctor works from symptoms, not photo recognition. Schemes are hand-checked and dated (`HELP_CHECKED`), so they need a periodic re-check.

---

Written from the source code on 17 November 2026, updated for the combined app on 20 November 2026. Source: [github.com/tgopinath/farmer-friend](https://github.com/tgopinath/farmer-friend) (web app) and [github.com/tgopinath/FarmerFriend-iOS](https://github.com/tgopinath/FarmerFriend-iOS) (iPhone shell).
