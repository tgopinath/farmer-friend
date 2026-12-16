// The keyed server routes (Ask AI, mandi prices, Firebase config) with the outside services mocked.
// Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import * as ask from '../api/ask.js';
import * as mandi from '../api/mandi.js';
import * as fbconfig from '../api/fbconfig.js';

const realFetch = globalThis.fetch;
// Clear the keys before and after each test so a key in the shell environment is never used.
const clearKeys = () => { for (const k of ['GEMINI_API_KEY', 'GEMINI_MODEL', 'DATA_GOV_IN_KEY', 'FIREBASE_WEB_CONFIG']) delete process.env[k]; };
clearKeys();
test.beforeEach(clearKeys);
test.afterEach(() => { globalThis.fetch = realFetch; clearKeys(); });
const site = 'https://farmerfriend.vercel.app';
const askReq = (body, h = {}) => new Request(site + '/api/ask', { method: 'POST', body: JSON.stringify(body), headers: { origin: site, 'content-type': 'application/json', 'x-forwarded-for': h.ip || '10.0.0.' + Math.random(), ...h } });

test('ask: 503 not_configured without GEMINI_API_KEY; never calls out', async () => {
  globalThis.fetch = () => { throw new Error('should not fetch'); };
  const r = await ask.POST(askReq({ q: 'When to sow ragi?' }));
  assert.equal(r.status, 503); assert.deepEqual(await r.json(), { error: 'not_configured' });
});

test('ask: sends the question with the farm-safety instructions, key in a header, returns the answer', async () => {
  process.env.GEMINI_API_KEY = 'test-key';
  let seen;
  globalThis.fetch = async (url, init) => { seen = { url, init, body: JSON.parse(init.body) }; return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'Sow ragi in June–July.' }] } }] })); };
  const r = await ask.POST(askReq({ q: 'When to sow ragi?', lang: 'ta', history: [{ role: 'user', text: 'hi' }, { role: 'model', text: 'hello' }] }));
  assert.equal(r.status, 200);
  assert.equal((await r.json()).answer, 'Sow ragi in June–July.');
  assert.match(seen.url, /generativelanguage\.googleapis\.com\/v1beta\/models\/[\w.-]+:generateContent$/);
  assert.ok(!seen.url.includes('test-key'), 'key is not in the URL');
  assert.equal(seen.init.headers['x-goog-api-key'], 'test-key');
  assert.match(seen.body.systemInstruction.parts[0].text, /Never give a chemical pesticide/);
  assert.match(seen.body.systemInstruction.parts[0].text, /Answer in Tamil/);
  assert.equal(seen.body.contents.length, 3);
  assert.equal(seen.body.contents.at(-1).parts[0].text, 'When to sow ragi?');
});

test('ask: bad input, other sites, quota, upstream and rate limit', async () => {
  process.env.GEMINI_API_KEY = 'k';
  assert.equal((await ask.POST(askReq({ q: '' }))).status, 400);
  assert.equal((await ask.POST(askReq({ q: 'hello there' }, { origin: 'https://evil.example' }))).status, 403);
  globalThis.fetch = async () => new Response('{}', { status: 429 });
  assert.equal((await ask.POST(askReq({ q: 'hello there' }))).status, 429);
  globalThis.fetch = async () => new Response('{}', { status: 500 });
  assert.equal((await ask.POST(askReq({ q: 'hello there' }))).status, 502);
  globalThis.fetch = async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }));
  const codes = [];
  for (let i = 0; i < 10; i++) codes.push((await ask.POST(askReq({ q: 'hello there' }, { 'x-forwarded-for': '9.9.9.9' }))).status);
  assert.deepEqual(codes.slice(0, 8), Array(8).fill(200));
  assert.equal(codes[9], 429);
});

const mandiReq = qs => new Request(`${site}/api/mandi?${qs}`, { headers: { origin: site } });
test('mandi: 503 without DATA_GOV_IN_KEY', async () => {
  assert.equal((await mandi.GET(mandiReq('commodity=Tomato'))).status, 503);
});

test('mandi: asks data.gov.in for the Agmarknet resource and maps the rows', async () => {
  process.env.DATA_GOV_IN_KEY = 'gov-key';
  let url;
  globalThis.fetch = async u => { url = new URL(u); return new Response(JSON.stringify({ updated_date: '2026-12-16', records: [
    { state: 'Tamil Nadu', district: 'Madurai', market: 'Madurai', commodity: 'Tomato', variety: 'Hybrid', grade: 'FAQ', arrival_date: '16/12/2026', min_price: '1200', max_price: '1800', modal_price: '1500' },
    { State: 'Tamil Nadu', District: 'Coimbatore', Market: 'Mettupalayam', Commodity: 'Tomato', Variety: 'Local', Grade: 'FAQ', Arrival_Date: '16/12/2026', Min_Price: 1000, Max_Price: 1600, Modal_Price: 1300 },
    { state: 'Tamil Nadu', district: 'X', market: '', modal_price: '1' },
  ] })); };
  const r = await mandi.GET(mandiReq('commodity=Tomato&district=Madurai'));
  assert.equal(r.status, 200);
  const j = await r.json();
  assert.equal(url.pathname, '/resource/' + mandi.RESOURCE);
  assert.equal(url.searchParams.get('api-key'), 'gov-key');
  assert.equal(url.searchParams.get('filters[commodity]'), 'Tomato');
  assert.equal(url.searchParams.get('filters[state.keyword]'), 'Tamil Nadu');
  assert.equal(url.searchParams.get('filters[district]'), 'Madurai');
  assert.equal(j.records.length, 2);
  assert.deepEqual(j.records[0], { state: 'Tamil Nadu', district: 'Coimbatore', market: 'Mettupalayam', commodity: 'Tomato', variety: 'Local', grade: 'FAQ', date: '16/12/2026', min: 1000, max: 1600, modal: 1300 });
  assert.equal(j.records[1].modal, 1500);
  assert.ok(!JSON.stringify(j).includes('gov-key'), 'key never in the answer');
});

test('mandi: needs a commodity; upstream errors are reported, not invented', async () => {
  process.env.DATA_GOV_IN_KEY = 'k';
  assert.equal((await mandi.GET(mandiReq(''))).status, 400);
  globalThis.fetch = async () => new Response('nope', { status: 403 });
  assert.deepEqual(await (await mandi.GET(mandiReq('commodity=Onion'))).json(), { error: 'bad_key' });
  globalThis.fetch = async () => new Response('{"message":"x"}');
  assert.equal((await mandi.GET(mandiReq('commodity=Onion'))).status, 502);
});

test('fbconfig: 503 until FIREBASE_WEB_CONFIG is set, then only the public fields', async () => {
  assert.equal(fbconfig.GET().status, 503);
  process.env.FIREBASE_WEB_CONFIG = JSON.stringify({ apiKey: 'AIza-test', authDomain: 'gopinath-apps.firebaseapp.com', projectId: 'gopinath-apps', appId: '1:2:web:3', extra: 'x' });
  const j = await fbconfig.GET().json();
  assert.deepEqual(Object.keys(j).sort(), ['apiKey', 'appId', 'authDomain', 'projectId']);
});
