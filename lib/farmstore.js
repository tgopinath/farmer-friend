// One farm profile for every section, kept on this device (localStorage "ff.farm"):
// fields and water sources, watering logs and catchments (Water). Export and import keep a backup.
// Livestock and farm books live in the standalone Farm Manager app; records saved here before the
// split (animals, transactions…) are loaded and kept as they were, just not shown.
(function (root) {
  const KEY = 'ff.farm';
  const COLLECTIONS = ['fields', 'sources', 'logs', 'catchments'];
  const blank = () => ({ v: 1, sample: false, running: null, annualRain: 900, ...Object.fromEntries(COLLECTIONS.map(c => [c, []])) });
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  const pad = n => String(n).padStart(2, '0');
  const localISO = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (s, n) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return localISO(d); };

  // A sample farm near Coimbatore, dated relative to today: four irrigated fields on a borewell, a farm pond
  // and a rooftop sump, with their watering logs and rain catchments (from the Water Manager demo).
  function sample(today = localISO()) {
    const t = today, day = n => addDays(t, n);
    let n = 0;
    const r = o => ({ id: o.id || 's' + (++n), ...o });
    const bore = r({ id: 's-bore', name: 'Borewell', kind: 'borewell', flowLpm: 220, hp: 5, depthFt: 650 });
    const pond = r({ id: 's-pond', name: 'Farm pond', kind: 'pond', flowLpm: 300, hp: 2, capacityL: 800000, levelL: 520000 });
    const sump = r({ id: 's-sump', name: 'Rooftop sump', kind: 'tank', flowLpm: 60, hp: 1, capacityL: 25000, levelL: 18000 });
    const fields = [
      r({ id: 's-tom', name: 'East plot', crop: 'tomato', acres: 1, soil: 'red', method: 'drip', sown: day(-48), sourceId: 's-bore' }),
      r({ id: 's-coc', name: 'Coconut grove', crop: 'coconut', acres: 3, soil: 'red', method: 'drip', sown: '', sourceId: 's-bore' }),
      r({ id: 's-pad', name: 'Low field', crop: 'paddy', acres: 0.5, soil: 'black', method: 'flood', sown: day(-22), sourceId: 's-pond' }),
      r({ id: 's-ban', name: 'Banana row', crop: 'banana', acres: 0.75, soil: 'loam', method: 'drip', sown: day(-150), sourceId: 's-pond' }),
    ];
    const logs = [];
    const water = (fieldId, sourceId, ago, minutes, flow) => logs.push(r({ type: 'water', fieldId, sourceId, date: day(-ago), minutes, litres: minutes * flow }));
    [12, 8, 4, 1].forEach(d => water('s-tom', 's-bore', d, 70, 220));
    [10, 3].forEach(d => water('s-coc', 's-bore', d, 150, 220));
    [9, 6, 3].forEach(d => water('s-pad', 's-pond', d, 140, 300));
    [7, 2].forEach(d => water('s-ban', 's-pond', d, 90, 300));
    logs.push(r({ type: 'check', fieldId: 's-tom', date: day(-20), level: 0 }));

    return {
      ...blank(), sample: true, fields, sources: [bore, pond, sump], logs,
      catchments: [
        r({ name: 'House terrace', surface: 'concrete', m2: 120, to: 'sump' }),
        r({ name: 'Store-room roof', surface: 'sheet', m2: 80, to: 'recharge' }),
        r({ name: 'Land draining to pit', surface: 'bare', m2: 600, to: 'recharge' }),
      ],
    };
  }

  function load(storage) {
    try { const raw = storage && storage.getItem(KEY); if (raw) return { ...blank(), ...JSON.parse(raw) }; } catch (e) {}
    return null;
  }

  // A small store over one plain object; every change is saved at once.
  function create(storage) {
    let db = load(storage) || sample();
    const save = () => { try { storage && storage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
    if (!load(storage)) save();
    return {
      get data() { return db; },
      list: c => db[c] || (db[c] = []),
      find: (c, id) => (db[c] || []).find(x => x.id === id),
      add(c, rec) { const x = { ...rec, id: rec.id || uid() }; (db[c] || (db[c] = [])).push(x); save(); return x; },
      update(c, id, patch) { const x = (db[c] || []).find(r => r.id === id); if (x) { Object.assign(x, patch); save(); } return x; },
      remove(c, id) { const list = db[c] || [], i = list.findIndex(r => r.id === id); if (i < 0) return null; const [gone] = list.splice(i, 1); save(); return { gone, i }; },
      restore(c, gone, i) { (db[c] || (db[c] = [])).splice(i, 0, gone); save(); },
      set(k, v) { db[k] = v; save(); },
      replace(next) { db = { ...blank(), ...next }; save(); },
      reset(kind) { db = kind === 'sample' ? sample() : blank(); save(); },
      exportJSON: () => JSON.stringify(db, null, 2),
      save,
    };
  }

  root.FFFarm = { KEY, COLLECTIONS, blank, sample, create, uid, localISO, addDays };
})(typeof self !== 'undefined' ? self : globalThis);
