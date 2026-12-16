// Tests for the Crop doctor's symptom sorting and the Help data (schemes, helplines, links).
// Run: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = decodeURIComponent(new URL('..', import.meta.url).pathname);
const more = readdirSync(root).filter(f => /^data-crops-more-\d+\.js$/.test(f)).sort();
const src = ['images.js', 'data-crops.js', ...more, 'data-help.js', 'lib/doctor.js'].map(f => readFileSync(root + f, 'utf8')).join('\n')
  .replace(/^const (\w+) =/gm, 'globalThis.$1 =');
globalThis.window = globalThis;
new Function(src)();
const { FFDoctor } = globalThis;

test('doctor: every pest of every crop lands in a symptom group, almost none in "other"', () => {
  let n = 0, other = [];
  for (const c of CROPS) {
    const groups = FFDoctor.forCrop(c.pests);
    const seen = new Set(groups.flatMap(g => g.items));
    assert.equal(seen.size, c.pests.length, `${c.id}: every problem shows under some symptom`);
    for (const g of groups) assert.ok(DOCTOR_GROUPS[g.id], `${g.id} has text`);
    c.pests.forEach(([name]) => { n++; if (FFDoctor.classify(name).includes('other')) other.push(name); });
  }
  assert.ok(n > 150);
  assert.ok(other.length <= 3, 'unsorted: ' + other.join(', '));
});

test('doctor: typical names go to the expected symptom', () => {
  const is = (name, g) => assert.ok(FFDoctor.classify(name).includes(g), `${name} → ${g} (got ${FFDoctor.classify(name)})`);
  const not = (name, g) => assert.ok(!FFDoctor.classify(name).includes(g), `${name} not → ${g}`);
  is('Stem borer', 'stem'); is('Shoot fly', 'stem'); is('Fruit fly', 'fruit'); is('Pod borer (Helicoverpa)', 'fruit');
  is('Aphids', 'sucking'); is('Whitefly', 'sucking'); is('Thrips and mites', 'sucking'); is('Leaf curl virus', 'virus');
  is('Early blight', 'spots'); is('Powdery mildew', 'powder'); is('Panama wilt', 'wilt'); is('Root-knot nematode', 'roots');
  is('Termites', 'roots'); not('Termites', 'sucking'); is('Leaf folder', 'holes'); is('Fall armyworm', 'holes');
  not('Fruit-sucking moth', 'sucking'); not('Bark eating caterpillar', 'holes'); is('Parrots and birds', 'animals');
  is('Mosaic and whitefly', 'virus'); is('Mosaic and whitefly', 'sucking');
});

test('help: schemes are complete, bilingual, sourced and dated', () => {
  assert.match(HELP_CHECKED, /^\d{4}-\d{2}-\d{2}$/);
  const ids = new Set();
  for (const s of SCHEMES) {
    assert.ok(!ids.has(s.id), 'unique id ' + s.id); ids.add(s.id);
    assert.ok(['central', 'tn'].includes(s.level));
    for (const k of ['name', 'gives', 'who', 'how']) assert.ok(s[k].en && s[k].ta, `${s.id}.${k}`);
    assert.match(s.link, /^https:\/\//);
    assert.ok(s.refs.length && s.refs.every(([t, u]) => t && /^https:\/\//.test(u)), `${s.id} refs`);
  }
  for (const id of ['pm-kisan', 'pmfby', 'kcc', 'soil-health', 'solar-pump', 'uzhavar-sandhai']) assert.ok(ids.has(id), id);
});

test('help: helplines, price and input links are official and have no affiliate tags', () => {
  const kcc = EXPERTS.find(x => x.id === 'kcc');
  assert.equal(kcc.phone, '18001801551'); assert.equal(kcc.show, '1800-180-1551');
  const urls = [...PRICE_LINKS, ...EXPERTS, ...BUY_LINKS].flatMap(x => [x.url, ...(x.refs || []).map(r => r[1])]).filter(Boolean);
  for (const u of urls) {
    assert.match(u, /^https:\/\//, u);
    assert.doesNotMatch(u, /[?&](ref|aff|affiliate|utm_[a-z]+|tag)=/i, 'no affiliate or tracking: ' + u);
    assert.match(new URL(u).hostname, /(gov\.in|nic\.in|icar\.org\.in|tnau\.ac\.in|iffco\.in|play\.google\.com)$/, 'official host: ' + u);
  }
});
