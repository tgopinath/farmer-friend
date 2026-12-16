// Offline test: opens the app once in headless Chrome so the service worker installs and precaches,
// then STOPS the local web server and reloads every kind of screen (crop guides, recipes, drying,
// water, crop doctor, schemes, helplines) in English and Tamil. Fails if any screen is empty or errors.
// Run: node tools/offline.mjs
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ROUTES = process.env.ROUTES ? process.env.ROUTES.split(',') : ['#/', '#/crops', '#/crop/rice', '#/crop/coconut', '#/crop/apple', '#/seasons', '#/organic', '#/organic/jeevamrutham', '#/sources',
  '#/water', '#/water/rain', '#/drying/materials', '#/drying/m/turmeric', '#/drying/guide',
  '#/doctor', '#/doctor/tomato/sucking', '#/help', '#/help/schemes', '#/help/prices', '#/help/expert', '#/help/buy', '#/settings'];
const tmp = fs.mkdtempSync(path.join(ROOT, '.smoke-'));
const port = 5800 + Math.floor(Math.random() * 90), dbg = port + 1000;
let server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1', '--directory', ROOT], { stdio: 'ignore' });
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${dbg}`, `--user-data-dir=${tmp}/p`, 'about:blank'], { stdio: 'ignore' });
let failures = 0;
try {
  let ws;
  for (let i = 0; i < 60 && !ws; i++) { try { const p = (await (await fetch(`http://127.0.0.1:${dbg}/json`)).json()).find(t => t.type === 'page'); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} if (!ws) await sleep(250); }
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let id = 0; const pending = {}, errors = [];
  ws.onmessage = e => { const m = JSON.parse(e.data);
    if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJS = async expr => (await Promise.race([send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }), sleep(15000).then(() => ({}))])).result?.result?.value;
  const keepAlive = setInterval(() => {}, 1000);
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const origin = `http://127.0.0.1:${port}`;
  // First, online visit: wait until the service worker controls the page and has finished precaching.
  await send('Page.navigate', { url: `${origin}/` }); await sleep(1500);
  const ready = await evalJS(`(async () => { await navigator.serviceWorker.ready; for (let i = 0; i < 80 && !navigator.serviceWorker.controller; i++) await new Promise(r => setTimeout(r, 250)); return !!navigator.serviceWorker.controller; })()`);
  if (!ready) throw new Error('service worker never took control of the page');
  // Let the background photo warm-up finish.
  let photos = 0;
  for (let i = 0; i < 60; i++) { photos = await evalJS(`caches.open('ff-img-v2').then(c => c.keys()).then(k => k.length)`); if (photos >= 88) break; await sleep(500); }
  const shell = await evalJS(`caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys()).then(x => k + ':' + x.length))))`);
  console.log('caches:', shell.join(', '), `· photos warmed: ${photos}`);
  // Now really go offline: stop the web server.
  server.kill(); server = null; await sleep(800);
  const probe = await evalJS(`navigator.serviceWorker.controller ? 'controlled' : 'not controlled'`) + ', ' + await evalJS(`fetch('/index.html?probe=' + Date.now(), { cache: 'no-store' }).then(r => 'served ' + r.status).catch(() => 'network down')`);
  console.log('server stopped, page fetch now:', probe);
  for (const lang of ['en', 'ta']) {
    await evalJS(`localStorage.setItem('ff.lang', '"${lang}"'); true`);
    for (const r of ROUTES) {
      errors.length = 0;
      await send('Page.navigate', { url: `${origin}/index.html?n=${++id}${r}` }); await sleep(600);
      for (let i = 0; i < 20 && !(await evalJS(`(document.querySelector('#app')?.innerText.trim().length || 0) > 40 && document.readyState === 'complete'`)); i++) await sleep(400);
      const out = await evalJS(`(() => { const t = document.querySelector('#app')?.innerText.trim() || ''; return { len: t.length, title: document.title, img: [...document.querySelectorAll('#app img')].filter(i => i.complete && i.naturalWidth > 0 && i.src.includes('/img/')).length }; })()`);
      const bad = !out || out.len < 40 || errors.length;
      if (bad) { failures++; console.log('FAIL offline', lang, r, JSON.stringify(out), errors.join(' | ')); }
      else console.log('ok offline', lang, r.padEnd(26), `${out.len} chars, ${out.img} local photos`);
    }
  }
  console.log(failures ? `${failures} screen(s) failed offline` : 'OK: every screen opens offline in English and Tamil');
  ws.close(); clearInterval(keepAlive);
} finally {
  chrome.kill(); if (server) server.kill(); await sleep(500);
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
process.exit(failures ? 1 : 0);
