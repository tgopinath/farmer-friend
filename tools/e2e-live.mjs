// Headless Chrome run of Ask AI, live mandi prices and the community board.
// /api/ask and /api/mandi are mocked; the community board runs against the Firebase Auth and Firestore
// emulators with the real ff_ rules. Run from firebase/: npm run test:e2e
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FS_PORT = 8190, AUTH_PORT = 9199, PROJECT = 'demo-farmerfriend';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const tmp = fs.mkdtempSync(path.join(ROOT, '.smoke-'));
const port = 6100 + Math.floor(Math.random() * 200), dbg = port + 1000;
const server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1', '--directory', ROOT], { stdio: 'ignore' });
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${dbg}`, `--user-data-dir=${tmp}/p`, 'about:blank'], { stdio: 'ignore' });
let askMode = 'ok', failed = 0;
const MANDI = { source: 'Agmarknet via data.gov.in', records: [
  { state: 'Tamil Nadu', district: 'Madurai', market: 'Madurai', commodity: 'Tomato', variety: 'Hybrid', grade: 'FAQ', date: '16/12/2026', min: 1200, max: 1800, modal: 1500 },
  { state: 'Tamil Nadu', district: 'Coimbatore', market: 'Mettupalayam', commodity: 'Tomato', variety: 'Local', grade: 'FAQ', date: '16/12/2026', min: 1000, max: 1600, modal: 1300 },
] };
const FBCFG = { apiKey: 'demo-key', authDomain: 'demo.firebaseapp.com', projectId: PROJECT, appId: '1:1:web:1', emulator: { auth: AUTH_PORT, firestore: FS_PORT } };
const check = async (name, fn) => { try { await fn(); console.log('ok  ', name); } catch (e) { failed++; console.log('FAIL', name, '\n    ', e.message); } };
try {
  let ws;
  for (let i = 0; i < 60 && !ws; i++) { try { const p = (await (await fetch(`http://127.0.0.1:${dbg}/json`)).json()).find(t => t.type === 'page'); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} if (!ws) await sleep(250); }
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const pending = {}, seen = { ask: [], mandi: [] };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const reply = (requestId, status, body) => send('Fetch.fulfillRequest', { requestId, responseCode: status, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }], body: Buffer.from(JSON.stringify(body)).toString('base64') });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
    if (m.method !== 'Fetch.requestPaused') return;
    const { requestId, request } = m.params, u = new URL(request.url);
    if (u.pathname === '/api/ask') { seen.ask.push(JSON.parse(request.postData || '{}')); askMode === 'ok' ? reply(requestId, 200, { answer: 'Use Neemastra in the evening.\nCheck again in 3 days.' }) : reply(requestId, 503, { error: 'not_configured' }); }
    else if (u.pathname === '/api/mandi') { seen.mandi.push(u.search); reply(requestId, 200, MANDI); }
    else if (u.pathname === '/api/fbconfig') reply(requestId, 200, FBCFG);
    else send('Fetch.continueRequest', { requestId });
  };
  const origin = `http://127.0.0.1:${port}`;
  const js = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || 'eval error'); return r.result.result.value; };
  const until = async (expr, ms = 20000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await js(expr)) return; } catch {} await sleep(200); } throw new Error('timed out waiting for ' + expr); };
  const go = async hash => { await send('Page.navigate', { url: `${origin}/index.html${hash}` }); await sleep(600); };
  await send('Fetch.enable', { patterns: [{ urlPattern: '*/api/*' }] });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await go('#/'); await js(`localStorage.clear(); sessionStorage.clear(); localStorage.setItem('ff.lang', '"en"')`);
  const noOverflow = async () => assert.equal(await js(`document.documentElement.scrollWidth > innerWidth + 1`), false, 'page scrolls sideways on a phone');

  await check('Ask AI: question goes to /api/ask and the answer shows', async () => {
    await go('#/help/ask'); await until(`!!document.querySelector('#askForm')`);
    await js(`document.querySelector('#askQ').value = 'My brinjal leaves have holes'; document.querySelector('#askForm').requestSubmit()`);
    await until(`document.querySelectorAll('.ask-msg.ai').length === 1`);
    assert.match(await js(`document.querySelector('.ask-msg.ai').textContent`), /Neemastra/);
    assert.equal(seen.ask[0].q, 'My brinjal leaves have holes'); assert.equal(seen.ask[0].lang, 'en');
    await noOverflow();
  });
  await check('Ask AI: not switched on → says so and offers the helpline', async () => {
    askMode = 'off'; await js(`sessionStorage.clear()`); await go('#/help/ask'); await until(`!!document.querySelector('#askForm')`);
    await js(`document.querySelector('#askQ').value = 'When to sow ragi?'; document.querySelector('#askForm').requestSubmit()`);
    await until(`/not switched on/.test(document.querySelector('#askOff').textContent)`);
    assert.ok(await js(`!!document.querySelector('#askOff a[href^="tel:"]')`));
  });
  await check('Mandi prices: table of today\'s prices from /api/mandi', async () => {
    await go('#/help/prices'); await until(`!!document.querySelector('#mandiForm')`);
    await js(`document.querySelector('#mandiC').value = 'Tomato'; document.querySelector('#mandiD').value = ''; document.querySelector('#mandiForm').requestSubmit()`);
    await until(`document.querySelectorAll('.price-table tbody tr').length === 2`);
    assert.match(seen.mandi.at(-1), /commodity=Tomato/);
    assert.match(await js(`document.querySelector('.price-table').textContent`), /Mettupalayam.*₹1,300/s);
    await noOverflow();
  });
  await check('Community: post → moderator approves → shows to everyone → answer → approve', async () => {
    await go('#/help/community'); await until(`!!document.querySelector('#commForm')`);
    await js(`document.querySelector('#cName').value = 'Kumar'; document.querySelector('#cText').value = 'My tomato leaves curl up. What should I do?'; document.querySelector('#cCrop').value = 'Tomato'; document.querySelector('#commForm').requestSubmit()`);
    await until(`/Sent\\./.test(document.querySelector('#cMsg').textContent)`);
    const uid = await js(`document.querySelector('#commBody').textContent.match(/moderation: (\\S+)/)[1]`);
    // A moderator is added by hand in the console; here through the emulator's admin bypass.
    const r = await fetch(`http://127.0.0.1:${FS_PORT}/v1/projects/${PROJECT}/databases/(default)/documents/ff_mods/${uid}`, { method: 'PATCH', headers: { Authorization: 'Bearer owner', 'content-type': 'application/json' }, body: JSON.stringify({ fields: { since: { integerValue: '1' } } }) });
    assert.ok(r.ok, 'seed moderator');
    await go('#/help'); await go('#/help/community');
    await until(`document.querySelectorAll('#modList [data-mod]').length >= 2`);
    assert.match(await js(`document.querySelector('.comm-mine').textContent`), /Waiting for a check/);
    await js(`document.querySelector('#modList [data-mod*="|approved|"]').click()`);
    await until(`!document.querySelector('#modList .mod-item')`);
    await go('#/help'); await go('#/help/community');
    await until(`document.querySelectorAll('details.comm-q').length === 1`);
    await js(`const d = document.querySelector('details.comm-q'); d.open = true; d.querySelector('textarea').value = 'Spray Neemastra and remove curled leaves.'; d.querySelector('form').requestSubmit()`);
    await until(`/Sent\\./.test(document.querySelector('.comm-reply [role=status]').textContent)`);
    await go('#/help'); await go('#/help/community');
    await until(`document.querySelectorAll('#modList [data-mod*="answers"]').length >= 1`);
    await js(`document.querySelector('#modList [data-mod*="answers"][data-mod*="|approved|"]').click()`);
    await until(`!document.querySelector('#modList .mod-item')`);
    await go('#/help'); await go('#/help/community');
    await until(`/1 answer/.test(document.querySelector('details.comm-q summary').textContent)`);
    await js(`document.querySelector('details.comm-q').open = true`);
    await until(`/remove curled leaves/.test(document.querySelector('.comm-ans')?.textContent || '')`);
    await noOverflow();
  });
  ws.close();
} finally {
  const exited = new Promise(r => chrome.once('exit', r));
  chrome.kill(); server.kill();
  await Promise.race([exited, sleep(5000)]);
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
process.exit(failed ? 1 : 0);
