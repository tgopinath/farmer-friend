// Checks offline support: every script and stylesheet index.html loads is precached by sw.js, every
// precached file exists, the photo list is current, and vercel.json serves the app files with no-cache.
// Run: node tools/check-offline.mjs
import { readFileSync, existsSync } from 'node:fs';
import { text } from './sw-assets.mjs';
const root = decodeURIComponent(new URL('..', import.meta.url).pathname);
const html = readFileSync(root + 'index.html', 'utf8'), sw = readFileSync(root + 'sw.js', 'utf8');
const files = JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'));
const local = [...html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|json|png|svg))"/g)].map(m => m[1]);
const errs = [];
for (const f of local) if (!files.includes(f)) errs.push(`index.html loads ${f} but sw.js does not precache it`);
for (const f of files) if (f !== './' && !existsSync(root + f)) errs.push(`sw.js precaches missing file ${f}`);
if (readFileSync(root + 'sw-assets.js', 'utf8') !== text()) errs.push('sw-assets.js is out of date: run node tools/sw-assets.mjs');
const nc = JSON.parse(readFileSync(root + 'vercel.json', 'utf8')).headers[0].source;
for (const f of local.filter(f => /\.(js|css)$/.test(f) && !f.startsWith('kolam/'))) if (!nc.includes(f)) errs.push(`vercel.json no-cache list misses ${f}`);
console.log(errs.length ? errs.join('\n') : `OK: ${files.length} app files precached, offline list matches index.html`);
process.exit(errs.length ? 1 : 0);
