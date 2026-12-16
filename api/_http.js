// Small helpers shared by the keyed endpoints (ask, mandi, fbconfig). No dependencies, so tests run without installs.
export const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
});
// Only our own site (and local testing) may call the keyed endpoints from a browser.
const ALLOWED = /^https:\/\/farmerfriend(-[a-z0-9-]+)?\.vercel\.app$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$|^capacitor:\/\/localhost$|^https:\/\/localhost$/;
export const badOrigin = req => { const o = req.headers.get('origin'); return !!o && !ALLOWED.test(o); };
// A rough per-instance limit (requests per IP per minute), enough to stop one phone looping on a paid key.
const hits = new Map();
export function limited(req, max = 8) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'anon', now = Date.now();
  const h = (hits.get(ip) || []).filter(t => now - t < 60_000);
  h.push(now); hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return h.length > max;
}
