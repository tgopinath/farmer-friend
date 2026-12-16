// GET /api/mandi?commodity=Tomato&state=Tamil%20Nadu&district=  → { records: [...], updated }
// Today's mandi (wholesale) prices from the Agmarknet dataset on data.gov.in ("Current daily price of various
// commodities from various markets"). The key is read from DATA_GOV_IN_KEY in the Vercel project settings.
// Nothing is made up: rows come straight from the dataset, prices in rupees per quintal as published.
import { json, badOrigin } from './_http.js';

export const RESOURCE = '9ef84268-d588-465a-a308-a864a43d0070';
const word = s => (typeof s === 'string' ? s.trim().replace(/[^\p{L}\p{N} ().&-]/gu, '').slice(0, 60) : '');
// Field names have appeared both lower-case and capitalised in this dataset; read either.
const f = (r, k) => r[k] ?? r[k.replace(/(^|_)(\w)/g, (_, a, b) => a + b.toUpperCase())] ?? r[k.toUpperCase()] ?? '';
const num = v => { const n = Number(String(v).replace(/,/g, '')); return Number.isFinite(n) ? n : null; };
export const mapRecord = r => ({
  state: f(r, 'state'), district: f(r, 'district'), market: f(r, 'market'), commodity: f(r, 'commodity'),
  variety: f(r, 'variety'), grade: f(r, 'grade'), date: f(r, 'arrival_date'),
  min: num(f(r, 'min_price')), max: num(f(r, 'max_price')), modal: num(f(r, 'modal_price')),
});

export async function GET(req) {
  if (badOrigin(req)) return json({ error: 'forbidden' }, 403);
  const key = process.env.DATA_GOV_IN_KEY;
  if (!key) return json({ error: 'not_configured' }, 503);
  const u = new URL(req.url), commodity = word(u.searchParams.get('commodity')), state = word(u.searchParams.get('state')) || 'Tamil Nadu', district = word(u.searchParams.get('district'));
  if (!commodity) return json({ error: 'need_commodity' }, 400);
  const q = new URLSearchParams({ 'api-key': key, format: 'json', limit: '200', offset: '0' });
  q.set('filters[state.keyword]', state);
  q.set('filters[commodity]', commodity);
  if (district) q.set('filters[district]', district);
  let r;
  try { r = await fetch(`https://api.data.gov.in/resource/${RESOURCE}?${q}`, { headers: { accept: 'application/json' } }); }
  catch { return json({ error: 'upstream' }, 502); }
  if (r.status === 401 || r.status === 403) return json({ error: 'bad_key' }, 502);
  if (!r.ok) return json({ error: 'upstream', status: r.status }, 502);
  const j = await r.json().catch(() => null);
  if (!j || !Array.isArray(j.records)) return json({ error: 'upstream' }, 502);
  const records = j.records.map(mapRecord).filter(x => x.market && x.modal != null)
    .sort((a, b) => a.district.localeCompare(b.district) || a.market.localeCompare(b.market));
  // Prices change once a day; let the CDN keep an answer for 30 minutes.
  return json({ records, updated: j.updated_date || null, source: 'Agmarknet via data.gov.in' }, 200, { 'cache-control': 'public, max-age=0, s-maxage=1800, stale-while-revalidate=3600' });
}
