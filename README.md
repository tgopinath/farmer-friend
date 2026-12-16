# FarmerFriend · விவசாயி நண்பன்

**Live app: https://farmerfriend.vercel.app**
Open it on a phone and choose *Add to Home Screen* to install it. Switch between English and தமிழ் at the top.

Admin (for adding plants): https://farmerfriend.vercel.app/admin.html

One farm app for Indian farmers, in English and Tamil. It combines three apps that used to be separate (FarmerFriend, Water Manager and Solar Dry House):

- **Today on your farm**: live weather with farm advice and one ranked "Needs attention" list from every section.
- **Crops & seasons**: what to plant each season (Kharif, Rabi, Zaid) and step-by-step guides for 78 crops, with photos, pest photos and videos; any other plant through iNaturalist and Wikipedia.
- **Organic inputs**: 10 compost and natural-input recipes with a field-size calculator.
- **Water** (was Water Manager): which field to water today from a daily soil water balance, rain and borewell recharge, water and pump use.
- **Drying** (was Solar Dry House): drying weather, 58 materials with ready dates from the forecast, a batch planner and a guide.
- **Crop doctor** (in Crops): pick a crop, then what you see (holes in leaves, tiny insects, spots, wilting and so on); it lists the likely problems from that crop's sourced pest list with the organic/IPM action and pest photos. There is no photo recognition: it says so and points to the KVK and Kisan Call Centre.
- **Help**: government schemes (PM-KISAN, PMFBY crop insurance, Kisan Credit Card, Soil Health Card, Tamil Nadu drip and sprinkler, solar pump and machinery subsidies, Uzhavar Sandhai, the Uzhavar app), each with what you get, who qualifies, how to apply, the official link, the sources and a "checked on" date; links to official market price sites; free expert helplines (Kisan Call Centre 1800-180-1551, your KVK, TNAU Agritech); and official places to buy seed and fertiliser.
- **Share on WhatsApp** from crop guides, recipes, schemes and Crop doctor results.

Livestock and farm accounts are not part of FarmerFriend: they live in the standalone Farm Manager app (https://farm-manager-lemon.vercel.app), linked from the bottom of Today. Farm records saved by the combined app before 30 Nov 2026 are left untouched in the browser, just no longer shown.

The app opens with a sample farm so every section can be tried; Settings starts an empty farm or backs it up.

On a computer the sections sit in a left sidebar (Dashboard, Crops, Water, Drying, Help) with each section's pages under it; phones use the bottom tab bar. The language switch is in Settings. Profile is a guest login for now: your name, farm name and village stay on the device.

### Live services under Help (each behind a server route; the key never reaches the phone)

- **Today's mandi prices:** `api/mandi.js` asks the Agmarknet "current daily price" dataset on data.gov.in and shows min, max and modal price per market, as published. Needs `DATA_GOV_IN_KEY` (free key from data.gov.in) in the Vercel project; until then the page says so and keeps the links to Agmarknet, e-NAM and Uzhavar Sandhai.
- **Ask AI:** `api/ask.js` sends the question to Google's Gemini API with farm-safety instructions (no chemical doses, prices or scheme amounts from memory; point to KVK / Kisan Call Centre). Needs `GEMINI_API_KEY` (optional `GEMINI_MODEL`). Without it the page says AI answers are not switched on.
- **Farmer community:** a moderated Q&A board on Firestore (project gopinath-apps, collections `ff_questions` with an `answers` subcollection, `ff_mods`, `ff_reports`). Posts start as pending; a moderator approves or hides them. Rules are in `firebase/ff.rules` (the ff_ block of the shared rules file). Needs `FIREBASE_WEB_CONFIG` (the public web config JSON) in Vercel, Anonymous sign-in on, the ff_ block merged into the live rules, and a moderator's device id added as a doc in `ff_mods`.
- **Disease from a photo:** not done. No openly licensed plant-disease model has been tested on field photos of Tamil Nadu crops; the Crop doctor works from symptoms instead.

### Still not done (on purpose)

- **No shop, ads or affiliate links.** "Buy inputs" links only to government and cooperative sources.
- **Schemes change.** Every scheme shows the date it was checked and asks farmers to confirm on the official site. Re-check them when you update `HELP_CHECKED` in `data-help.js`.

Every figure was checked against TNAU, ICAR, NHB and Government of India sources (506 claims; see the
in-app accuracy report at `#/sources`). It is general guidance; farmers should confirm with their local KVK.

Plain HTML/CSS/JS, no build step. Run locally with `python3 -m http.server` and open http://localhost:8000.

**Offline:** after the first visit the service worker has every page, all 78 crop guides, recipes, drying data, schemes, helplines and the crop and recipe photos, so the app opens with no network. Weather, videos and other photos need the network. `node tools/offline.mjs` proves it: it loads the app, stops the local server and opens 22 screens in English and Tamil.

- `data-crops.js`, `data-compost.js`: English data · `data-ta-*.js`: Tamil translations · `i18n.js`: interface text
- `sources.js`: references and accuracy report · `tools/check-ta.mjs`: checks Tamil data matches the English
- `data-help.js`: schemes, price links, helplines, input sources and Crop doctor symptoms in English and Tamil · `lib/doctor.js`: sorts each crop's pests by symptom · `views-help.js`: Help pages, Crop doctor, WhatsApp share
- `lib/`: weather, water, drying, farm profile and Needs-attention logic · `views-*.js`: the new sections · `i18n-more.js`: their text in English and Tamil
- Checks: `node --test tests/*.mjs`, `node tools/check-crops.mjs`, `node tools/check-ta.mjs` (also checks the Help data has both languages and the same numbers), `node tools/check-offline.mjs` (every file index.html loads is precached), `node tools/smoke.mjs` (every screen, EN and Tamil, web/Android/iOS looks), `node tools/offline.mjs` (screens open with the server stopped)
- After adding crop or recipe photos run `node tools/sw-assets.mjs` so they are cached for offline use

How it is built (system, data flow, shells, deploy): [ARCHITECTURE.md](ARCHITECTURE.md)

## Tests

- `node --test tests/*.mjs`: logic, Help data, and the keyed routes with the outside services mocked.
- `node tools/smoke.mjs`: every screen in headless Chrome.
- In `firebase/` (`npm install` once, Java 11+): `npm run test:rules` (ff_ rules on the emulator) and `npm run test:e2e` (Ask AI, mandi prices and the community board end to end in headless Chrome against the Auth and Firestore emulators).
