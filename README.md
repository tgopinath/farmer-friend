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

Livestock and farm accounts are not part of FarmerFriend: they live in the standalone Farm Manager app (https://farm-manager-lemon.vercel.app), linked from the bottom of Today. Farm records saved by the combined app before 30 Nov 2026 are left untouched in the browser, just no longer shown.

The app opens with a sample farm so every section can be tried; Settings starts an empty farm or backs it up.

On a computer the sections sit in a left sidebar (Dashboard, Crops, Water, Drying) with each section's pages under it; phones use the bottom tab bar. The language switch is in Settings. Profile is a guest login for now: your name, farm name and village stay on the device.

Every figure was checked against TNAU, ICAR, NHB and Government of India sources (506 claims; see the
in-app accuracy report at `#/sources`). It is general guidance; farmers should confirm with their local KVK.

Plain HTML/CSS/JS, no build step. Run locally with `python3 -m http.server` and open http://localhost:8000.

- `data-crops.js`, `data-compost.js`: English data · `data-ta-*.js`: Tamil translations · `i18n.js`: interface text
- `sources.js`: references and accuracy report · `tools/check-ta.mjs`: checks Tamil data matches the English
- `lib/`: weather, water, drying, farm profile and Needs-attention logic · `views-*.js`: the new sections · `i18n-more.js`: their text in English and Tamil
- Checks: `node --test tests/*.mjs`, `node tools/check-crops.mjs`, `node tools/check-ta.mjs`, `node tools/smoke.mjs` (every screen, EN and Tamil, web/Android/iOS looks)

How it is built (system, data flow, shells, deploy): [ARCHITECTURE.md](ARCHITECTURE.md)
