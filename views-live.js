// Live services under Help, each behind a small server route so no key ever reaches the phone:
//  - Live mandi prices (api/mandi.js, Agmarknet on data.gov.in, key DATA_GOV_IN_KEY)
//  - Ask AI (api/ask.js, Gemini, key GEMINI_API_KEY)
//  - Farmer community: a moderated Q&A board on Firestore (project gopinath-apps, ff_ rules block;
//    public web config from api/fbconfig.js, FIREBASE_WEB_CONFIG)
// When a service is not switched on, its screen says so plainly and points to the free helplines.

Object.assign(I18N.en.h.nav, { ask: 'Ask AI', community: 'Community' });
Object.assign(I18N.ta.h.nav, { ask: 'AI-இடம் கேள்', community: 'சமூகம்' });
Object.assign(I18N.en.h, {
  pricesLede: 'Today\'s wholesale prices from government mandis (Agmarknet), straight from the official data service, and the official sites that publish them.',
  expertLede: 'Free help from people who can look at your problem. For a sick crop, someone who can see it is best, so call or visit.',
  liveTitle: 'Today\'s mandi prices', liveCommodity: 'Commodity (as Agmarknet names it)', liveDistrict: 'District (optional)', liveGo: 'Show prices',
  liveState: 'State', liveMarket: 'Market', liveVariety: 'Variety', liveMin: 'Min', liveMax: 'Max', liveModal: 'Most sales', liveDate: 'Date',
  livePer: 'Rupees per quintal (100 kg), as published by Agmarknet on data.gov.in.',
  liveOff: 'Live prices are not switched on yet: the free data.gov.in key has not been added. Use the official sites below.',
  liveNone: 'No prices for that commodity today. Try the Agmarknet spelling, e.g. Tomato, Onion, Banana, Paddy(Dhan)(Common).',
  liveFail: 'Could not reach the price service. Try again, or use the official sites below.', liveLoading: 'Fetching today\'s prices…',
  askSub: 'Type a farming question and get a quick answer', askTitle: 'Ask AI',
  askLede: 'Ask about crops, soil, water, pests or organic inputs. The answer comes from an AI model. It cannot see your crop and it can be wrong: check with your KVK or the Kisan Call Centre before you spray or spend.',
  askPh: 'e.g. My brinjal leaves have small holes. What can I do?', askSend: 'Ask', askThinking: 'Thinking…', askYou: 'You', askAi: 'AI answer',
  askOff: 'AI answers are not switched on yet (no AI service key has been added). Call the free Kisan Call Centre instead.',
  askQuota: 'Too many questions just now. Wait a minute and try again.', askFail: 'Could not get an answer. Check the internet and try again.',
  askClear: 'Clear chat', askNote: 'Your question is sent to Google\'s Gemini service to write the answer. Do not type your phone number or Aadhaar.',
  commSub: 'Ask other farmers; a moderator checks every post', commTitle: 'Farmer community',
  commLede: 'Ask a question or answer one. A moderator reads every post before others can see it, so it may take a while to appear.',
  commOff: 'The community board is not switched on yet. Ask the Kisan Call Centre or your KVK in the meantime.',
  commAsk: 'Ask the community', commName: 'Your name (shown with your post)', commText: 'Your question', commCrop: 'Crop (optional)', commDistrict: 'District (optional)',
  commPost: 'Send for checking', commSent: 'Sent. It will show here after a moderator checks it.', commMine: 'Your posts waiting for a check',
  commLatest: 'Questions', commEmpty: 'No questions yet. Be the first to ask.', commAnswers: n => (n === 1 ? '1 answer' : `${n} answers`),
  commAnswer: 'Your answer', commReply: 'Send answer for checking', commReport: 'Report', commReported: 'Thanks. A moderator will look at it.',
  commDelete: 'Delete', commPending: 'Waiting for a check', commRules: 'Be kind. No phone numbers, no selling, no chemical doses. Posts that break these are hidden.',
  commShort: 'Please write a little more (at least 10 letters).', commFail: 'Could not send. Check the internet and try again.', commLoading: 'Loading…',
  modTitle: 'Moderation', modApprove: 'Approve', modHide: 'Hide', modNone: 'Nothing waiting.', modReports: 'Reports',
  modYou: id => `Your device id for moderation: ${id}`,
});
Object.assign(I18N.ta.h, {
  pricesLede: 'அரசு மண்டிகளின் இன்றைய மொத்த விலை (அக்மார்க்நெட்), அதிகாரப்பூர்வ தரவுச் சேவையிலிருந்து நேரடியாக; அவற்றை வெளியிடும் அதிகாரப்பூர்வ தளங்களும்.',
  expertLede: 'உங்கள் பிரச்சினையைப் பார்க்கக்கூடிய மனிதர்களிடமிருந்து இலவச உதவி. நோயுற்ற பயிருக்கு அதைப் பார்க்கக்கூடியவரே சிறந்தவர்; அதனால் அழையுங்கள் அல்லது நேரில் செல்லுங்கள்.',
  liveTitle: 'இன்றைய மண்டி விலை', liveCommodity: 'பொருள் (அக்மார்க்நெட் பெயரில், ஆங்கிலத்தில்)', liveDistrict: 'மாவட்டம் (விருப்பம்)', liveGo: 'விலையைக் காட்டு',
  liveState: 'மாநிலம்', liveMarket: 'சந்தை', liveVariety: 'ரகம்', liveMin: 'குறைந்தது', liveMax: 'அதிகம்', liveModal: 'பெரும்பாலான விற்பனை', liveDate: 'தேதி',
  livePer: 'குவிண்டாலுக்கு (100 கிலோ) ரூபாய், data.gov.in-இல் அக்மார்க்நெட் வெளியிட்டபடி.',
  liveOff: 'நேரடி விலை இன்னும் இயக்கப்படவில்லை: இலவச data.gov.in சாவி சேர்க்கப்படவில்லை. கீழே உள்ள அதிகாரப்பூர்வ தளங்களைப் பயன்படுத்துங்கள்.',
  liveNone: 'இன்று அந்தப் பொருளுக்கு விலை இல்லை. அக்மார்க்நெட் எழுத்துக்கூட்டலில் முயலுங்கள், எ.கா. Tomato, Onion, Banana.',
  liveFail: 'விலைச் சேவையை அடைய முடியவில்லை. மீண்டும் முயலுங்கள் அல்லது கீழே உள்ள தளங்களைப் பயன்படுத்துங்கள்.', liveLoading: 'இன்றைய விலை பெறப்படுகிறது…',
  askSub: 'விவசாயக் கேள்வியைத் தட்டச்சு செய்து விரைவான பதில் பெறுங்கள்', askTitle: 'AI-இடம் கேள்',
  askLede: 'பயிர், மண், நீர், பூச்சி, இயற்கை இடுபொருள் பற்றிக் கேளுங்கள். பதில் ஒரு AI மாதிரியிடமிருந்து வருகிறது. அது உங்கள் பயிரைப் பார்க்க முடியாது, தவறாகவும் இருக்கலாம்: தெளிக்கும் முன் அல்லது செலவழிக்கும் முன் KVK அல்லது கிசான் அழைப்பு மையத்திடம் உறுதி செய்யுங்கள்.',
  askPh: 'எ.கா. என் கத்தரி இலைகளில் சிறு ஓட்டைகள். என்ன செய்வது?', askSend: 'கேள்', askThinking: 'யோசிக்கிறது…', askYou: 'நீங்கள்', askAi: 'AI பதில்',
  askOff: 'AI பதில்கள் இன்னும் இயக்கப்படவில்லை (AI சேவைச் சாவி சேர்க்கப்படவில்லை). இலவச கிசான் அழைப்பு மையத்தை அழையுங்கள்.',
  askQuota: 'இப்போது அதிகக் கேள்விகள். ஒரு நிமிடம் கழித்து முயலுங்கள்.', askFail: 'பதில் பெற முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.',
  askClear: 'உரையாடலை அழி', askNote: 'பதில் எழுத உங்கள் கேள்வி Google Gemini சேவைக்கு அனுப்பப்படும். தொலைபேசி எண், ஆதார் எண் எழுத வேண்டாம்.',
  commSub: 'மற்ற விவசாயிகளிடம் கேளுங்கள்; ஒவ்வொரு பதிவையும் ஒரு மதிப்பீட்டாளர் சரிபார்ப்பார்', commTitle: 'விவசாயிகள் சமூகம்',
  commLede: 'கேள்வி கேளுங்கள் அல்லது பதில் சொல்லுங்கள். மற்றவர்கள் பார்க்கும் முன் ஒவ்வொரு பதிவையும் மதிப்பீட்டாளர் படிப்பார்; அதனால் தோன்றச் சிறிது நேரமாகலாம்.',
  commOff: 'சமூகப் பலகை இன்னும் இயக்கப்படவில்லை. அதுவரை கிசான் அழைப்பு மையம் அல்லது உங்கள் KVK-இடம் கேளுங்கள்.',
  commAsk: 'சமூகத்திடம் கேள்', commName: 'உங்கள் பெயர் (பதிவுடன் காட்டப்படும்)', commText: 'உங்கள் கேள்வி', commCrop: 'பயிர் (விருப்பம்)', commDistrict: 'மாவட்டம் (விருப்பம்)',
  commPost: 'சரிபார்க்க அனுப்பு', commSent: 'அனுப்பப்பட்டது. மதிப்பீட்டாளர் சரிபார்த்த பின் இங்கே தோன்றும்.', commMine: 'சரிபார்ப்புக்குக் காத்திருக்கும் உங்கள் பதிவுகள்',
  commLatest: 'கேள்விகள்', commEmpty: 'இன்னும் கேள்விகள் இல்லை. முதலில் நீங்கள் கேளுங்கள்.', commAnswers: n => `${n} பதில்கள்`,
  commAnswer: 'உங்கள் பதில்', commReply: 'பதிலைச் சரிபார்க்க அனுப்பு', commReport: 'புகார்', commReported: 'நன்றி. மதிப்பீட்டாளர் பார்ப்பார்.',
  commDelete: 'நீக்கு', commPending: 'சரிபார்ப்புக்குக் காத்திருக்கிறது', commRules: 'அன்பாக இருங்கள். தொலைபேசி எண், விற்பனை, ரசாயன அளவு வேண்டாம். இவற்றை மீறும் பதிவுகள் மறைக்கப்படும்.',
  commShort: 'இன்னும் கொஞ்சம் எழுதுங்கள் (குறைந்தது 10 எழுத்துகள்).', commFail: 'அனுப்ப முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.', commLoading: 'ஏற்றுகிறது…',
  modTitle: 'மதிப்பீடு', modApprove: 'ஏற்று', modHide: 'மறை', modNone: 'காத்திருப்பவை இல்லை.', modReports: 'புகார்கள்',
  modYou: id => `மதிப்பீட்டுக்கான உங்கள் சாதன அடையாளம்: ${id}`,
});

const kccRow = () => `<div class="row-btns">${telLink(EXPERTS[0].phone, EXPERTS[0].show)}<a class="btn btn-outline sm" href="#/help/expert">${esc(L.h.nav.expert)}</a></div>`;
const offCard = text => `<section class="card panel call-card unsure"><div class="panel-head"><div><p>${esc(text)}</p></div></div>${kccRow()}</section>`;
async function apiJson(url, opts) {
  const r = await fetch(url, opts);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'fail'), { code: j.error || (r.status === 404 ? 'not_configured' : 'fail'), status: r.status });
  return j;
}

/* ---------- Live mandi prices (shown on the Market prices page) ---------- */
function liveMandiHtml(c) {
  const last = store.get('mandiQ', {});
  const commodity = c ? enName(c.id).split(' (')[0] : last.commodity || '';
  return `<section class="card panel live-prices" id="mandiLive"><div class="panel-head"><div><h2>${esc(L.h.liveTitle)}</h2><p>${esc(L.h.livePer)}</p></div></div>
    <form id="mandiForm" class="live-form">
      <label class="field"><span>${esc(L.h.liveCommodity)}</span><input id="mandiC" value="${esc(commodity)}" autocomplete="off" required maxlength="60"></label>
      <label class="field"><span>${esc(L.h.liveDistrict)}</span><input id="mandiD" value="${esc(last.district || '')}" autocomplete="off" maxlength="60"></label>
      <button class="btn btn-primary sm" type="submit">${icon('scale')}${esc(L.h.liveGo)}</button>
    </form>
    <div id="mandiOut" aria-live="polite"></div></section>`;
}
const rupee = n => (n == null ? '–' : '₹' + n.toLocaleString('en-IN'));
async function loadMandi() {
  const out = $('#mandiOut'); if (!out) return;
  const commodity = $('#mandiC').value.trim(), district = $('#mandiD').value.trim();
  if (!commodity) return;
  store.set('mandiQ', { commodity, district });
  out.innerHTML = `<p class="muted">${esc(L.h.liveLoading)}</p>`;
  try {
    const j = await apiJson(`api/mandi?commodity=${encodeURIComponent(commodity)}&district=${encodeURIComponent(district)}`);
    if (!$('#mandiOut')) return;
    out.innerHTML = !j.records.length ? `<p class="muted">${esc(L.h.liveNone)}</p>` : `<div class="table-wrap"><table class="price-table">
      <thead><tr><th>${esc(L.h.liveMarket)}</th><th>${esc(L.h.liveVariety)}</th><th>${esc(L.h.liveMin)}</th><th>${esc(L.h.liveMax)}</th><th>${esc(L.h.liveModal)}</th><th>${esc(L.h.liveDate)}</th></tr></thead>
      <tbody>${j.records.map(r => `<tr><td><b>${esc(r.market)}</b><small>${esc(r.district)}</small></td><td>${esc(r.variety || '')}</td><td>${rupee(r.min)}</td><td>${rupee(r.max)}</td><td><b>${rupee(r.modal)}</b></td><td>${esc(r.date)}</td></tr>`).join('')}</tbody></table></div>
      <p class="muted fine">${esc(j.source || 'Agmarknet via data.gov.in')}</p>`;
  } catch (e) {
    if ($('#mandiOut')) out.innerHTML = `<p class="muted">${esc(e.code === 'not_configured' ? L.h.liveOff : L.h.liveFail)}</p>`;
  }
}
function bindLiveMandi() {
  const f = $('#mandiForm'); if (!f) return;
  f.addEventListener('submit', e => { e.preventDefault(); loadMandi(); });
  if ($('#mandiC').value.trim()) loadMandi();
}

/* ---------- Ask AI ---------- */
let askLog = (() => { try { return JSON.parse(sessionStorage.getItem('ff.ask')) || []; } catch { return []; } })();
const saveAsk = () => { try { sessionStorage.setItem('ff.ask', JSON.stringify(askLog.slice(-20))); } catch {} };
const askBubble = m => `<div class="ask-msg ${m.role === 'model' ? 'ai' : 'me'}"><small>${esc(m.role === 'model' ? L.h.askAi : L.h.askYou)}</small><p>${esc(m.text).replace(/\n/g, '<br>')}</p></div>`;
function viewAsk() {
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.askTitle)}</h1><p class="page-lede">${esc(L.h.askLede)}</p>
    ${helpNav('ask')}
    <section class="card panel"><div class="ask-log" id="askLog" aria-live="polite">${askLog.map(askBubble).join('')}</div>
      <form id="askForm" class="ask-form"><label class="field"><span class="sr-only">${esc(L.h.askTitle)}</span><textarea id="askQ" rows="3" maxlength="1000" placeholder="${esc(L.h.askPh)}" required></textarea></label>
        <div class="row-btns"><button class="btn btn-primary sm" type="submit" id="askSend">${icon('chat')}${esc(L.h.askSend)}</button>${askLog.length ? `<button class="btn btn-outline sm" type="button" id="askClear">${esc(L.h.askClear)}</button>` : ''}</div></form>
      <p class="muted fine">${esc(L.h.askNote)}</p></section>
    <div id="askOff"></div>
    <section class="card panel call-card"><div class="panel-head"><div><h2>${esc(L.h.kccTitle)}</h2><p>${esc(hx(EXPERTS[0].what))}</p></div></div>${kccRow()}</section>
  </div>`;
}
function bindAsk() {
  const log = $('#askLog');
  log.scrollTop = log.scrollHeight;
  $('#askClear')?.addEventListener('click', () => { askLog = []; saveAsk(); rerender(); });
  $('#askForm').addEventListener('submit', async e => {
    e.preventDefault();
    const q = $('#askQ').value.trim(); if (q.length < 3) return;
    const history = askLog.slice(-6);
    askLog.push({ role: 'user', text: q }); saveAsk();
    log.insertAdjacentHTML('beforeend', askBubble({ role: 'user', text: q }) + `<p class="muted ask-wait">${esc(L.h.askThinking)}</p>`);
    $('#askQ').value = ''; $('#askSend').disabled = true; log.scrollTop = log.scrollHeight;
    try {
      const j = await apiJson('api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q, lang: LANG, history }) });
      askLog.push({ role: 'model', text: j.answer }); saveAsk();
      if (!$('#askLog')) return;
      log.querySelector('.ask-wait')?.remove();
      log.insertAdjacentHTML('beforeend', askBubble({ role: 'model', text: j.answer }));
    } catch (err) {
      askLog.pop(); saveAsk();
      if (!$('#askLog')) return;
      log.querySelector('.ask-wait')?.remove();
      if (err.code === 'not_configured') $('#askOff').innerHTML = offCard(L.h.askOff);
      else log.insertAdjacentHTML('beforeend', `<p class="muted">${esc(err.code === 'quota' || err.code === 'slow_down' ? L.h.askQuota : L.h.askFail)}</p>`);
    }
    if ($('#askSend')) { $('#askSend').disabled = false; log.scrollTop = log.scrollHeight; }
  });
}

/* ---------- Farmer community (Firestore, moderated) ---------- */
const FB_VER = '12.6.0';
let fbp = null;
// Loads the Firebase SDK from Google's CDN only when the board is opened, then signs in anonymously.
function community() {
  return fbp ||= (async () => {
    const cfg = await apiJson('api/fbconfig');
    const [{ initializeApp }, auth, fs] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore.js`),
    ]);
    const app = initializeApp(cfg, 'ff-community');
    const a = auth.getAuth(app), db = fs.getFirestore(app);
    // Local tests only: tools/e2e-live.mjs serves a config that points at the Firebase emulators.
    if (cfg.emulator && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      auth.connectAuthEmulator(a, `http://127.0.0.1:${cfg.emulator.auth}`, { disableWarnings: true });
      fs.connectFirestoreEmulator(db, '127.0.0.1', cfg.emulator.firestore);
    }
    const user = a.currentUser || (await auth.signInAnonymously(a)).user;
    return { db, fs, uid: user.uid };
  })().catch(e => { fbp = null; throw e; });
}
const when = t => { try { return (t?.toDate ? t.toDate() : new Date(t)).toLocaleDateString(L.locale, { day: 'numeric', month: 'short' }); } catch { return ''; } };
function viewCommunity() {
  const me = store.get('commName', '');
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.commTitle)}</h1><p class="page-lede">${esc(L.h.commLede)}</p>
    ${helpNav('community')}
    <div id="commBody"><p class="muted">${esc(L.h.commLoading)}</p></div>
    <template id="commFormT"><section class="card panel"><div class="panel-head"><div><h2>${esc(L.h.commAsk)}</h2><p>${esc(L.h.commRules)}</p></div></div>
      <form id="commForm" class="comm-form">
        <label class="field"><span>${esc(L.h.commName)}</span><input id="cName" maxlength="40" required value="${esc(me)}" autocomplete="nickname"></label>
        <label class="field"><span>${esc(L.h.commText)}</span><textarea id="cText" rows="3" minlength="10" maxlength="1000" required></textarea></label>
        <div class="two-col"><label class="field"><span>${esc(L.h.commCrop)}</span><input id="cCrop" maxlength="40"></label>
        <label class="field"><span>${esc(L.h.commDistrict)}</span><input id="cDist" maxlength="40"></label></div>
        <div class="row-btns"><button class="btn btn-primary sm" type="submit">${icon('chat')}${esc(L.h.commPost)}</button></div><p class="muted" id="cMsg" role="status"></p>
      </form></section></template>
  </div>`;
}
async function bindCommunity() {
  const body = $('#commBody');
  let c;
  try { c = await community(); } catch (e) { if ($('#commBody')) body.innerHTML = offCard(e.code === 'not_configured' ? L.h.commOff : L.h.commFail); return; }
  const { db, fs, uid } = c;
  const Q = fs.collection(db, 'ff_questions');
  const [pub, mine, mod] = await Promise.all([
    fs.getDocs(fs.query(Q, fs.where('status', '==', 'approved'), fs.limit(100))).catch(() => null),
    fs.getDocs(fs.query(Q, fs.where('uid', '==', uid), fs.limit(50))).catch(() => null),
    fs.getDoc(fs.doc(db, 'ff_mods', uid)).then(d => d.exists()).catch(() => false),
  ]);
  if (!$('#commBody')) return;
  if (!pub) { body.innerHTML = offCard(L.h.commFail); return; }
  const list = pub.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
  const waiting = (mine?.docs || []).map(d => ({ id: d.id, ...d.data() })).filter(x => x.status === 'pending');
  const qCard = x => `<details class="card comm-q" data-q="${x.id}"><summary><div class="grow"><b>${esc(x.text)}</b>
      <small>${esc(x.name)}${x.crop ? ' · ' + esc(x.crop) : ''}${x.district ? ' · ' + esc(x.district) : ''} · ${esc(when(x.createdAt))} · ${esc(L.h.commAnswers(x.answers || 0))}</small></div>${icon('next', 'chev')}</summary>
      <div class="comm-a" data-answers="${x.id}"></div>
      <form class="comm-reply" data-reply="${x.id}"><label class="field"><span>${esc(L.h.commAnswer)}</span><textarea rows="2" minlength="2" maxlength="1500" required></textarea></label>
        <div class="row-btns"><button class="btn btn-outline sm" type="submit">${esc(L.h.commReply)}</button><button class="btn btn-outline sm" type="button" data-report="ff_questions/${x.id}">${icon('alert')}${esc(L.h.commReport)}</button></div><p class="muted" role="status"></p></form></details>`;
  body.innerHTML = `${$('#commFormT').innerHTML}
    ${waiting.length ? `<section class="section"><div class="section-head"><div><h2>${esc(L.h.commMine)}</h2></div></div>${waiting.map(x => `<div class="card panel comm-mine"><b>${esc(x.text)}</b><small>${esc(L.h.commPending)}</small><button class="link" type="button" data-del="${x.id}">${esc(L.h.commDelete)}</button></div>`).join('')}</section>` : ''}
    <section class="section"><div class="section-head"><div><h2>${esc(L.h.commLatest)}</h2></div></div>${list.length ? list.map(qCard).join('') : `<p class="muted">${esc(L.h.commEmpty)}</p>`}</section>
    ${mod ? `<section class="section" id="modBox"><div class="section-head"><div><h2>${esc(L.h.modTitle)}</h2></div></div><div id="modList"></div></section>` : ''}
    <p class="muted fine">${esc(L.h.modYou(uid))}</p>`;
  const serverNow = fs.serverTimestamp();
  $('#commForm').addEventListener('submit', async e => {
    e.preventDefault();
    const msg = $('#cMsg'), name = $('#cName').value.trim(), text = $('#cText').value.trim();
    if (text.length < 10) { msg.textContent = L.h.commShort; return; }
    store.set('commName', name);
    const d = { uid, name, text, status: 'pending', createdAt: serverNow, answers: 0 };
    const crop = $('#cCrop').value.trim(), district = $('#cDist').value.trim();
    if (crop) d.crop = crop; if (district) d.district = district;
    try { await fs.addDoc(Q, d); msg.textContent = L.h.commSent; $('#cText').value = ''; } catch { msg.textContent = L.h.commFail; }
  });
  body.addEventListener('toggle', async e => {
    const det = e.target.closest?.('details[data-q]'); if (!det || !det.open) return;
    const box = det.querySelector('[data-answers]'); if (box.dataset.loaded) return; box.dataset.loaded = '1';
    const A = fs.collection(db, 'ff_questions', det.dataset.q, 'answers');
    const s = await fs.getDocs(fs.query(A, fs.where('status', '==', 'approved'), fs.limit(100))).catch(() => null);
    const items = (s?.docs || []).map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.createdAt?.toMillis?.() || 0) - (b.createdAt?.toMillis?.() || 0));
    box.innerHTML = items.map(a => `<div class="comm-ans"><p>${esc(a.text)}</p><small>${esc(a.name)} · ${esc(when(a.createdAt))} <button class="link" type="button" data-report="ff_questions/${det.dataset.q}/answers/${a.id}">${esc(L.h.commReport)}</button></small></div>`).join('');
  }, true);
  body.addEventListener('submit', async e => {
    const f = e.target.closest('form[data-reply]'); if (!f) return;
    e.preventDefault();
    const text = f.querySelector('textarea').value.trim(), msg = f.querySelector('[role=status]');
    const name = store.get('commName', '') || $('#cName').value.trim() || 'Farmer';
    try { await fs.addDoc(fs.collection(db, 'ff_questions', f.dataset.reply, 'answers'), { uid, name, text, status: 'pending', createdAt: serverNow, answers: 0 }); msg.textContent = L.h.commSent; f.reset(); }
    catch { msg.textContent = L.h.commFail; }
  });
  body.addEventListener('click', async e => {
    const rep = e.target.closest('[data-report]');
    if (rep) { e.preventDefault(); try { await fs.addDoc(fs.collection(db, 'ff_reports'), { uid, path: rep.dataset.report, reason: 'Reported from the app', createdAt: serverNow }); toast(L.h.commReported); } catch { toast(L.h.commFail); } return; }
    const del = e.target.closest('[data-del]');
    if (del) { try { await fs.deleteDoc(fs.doc(db, 'ff_questions', del.dataset.del)); del.closest('.comm-mine').remove(); } catch { toast(L.h.commFail); } return; }
    const m = e.target.closest('[data-mod]');
    if (m) {
      const [path, status, parent] = m.dataset.mod.split('|');
      try {
        await fs.updateDoc(fs.doc(db, path), { status });
        if (parent && status === 'approved') await fs.updateDoc(fs.doc(db, parent), { answers: fs.increment(1) });
        m.closest('.mod-item').remove();
      } catch { toast(L.h.commFail); }
    }
  });
  if (mod) loadMod(c);
}
async function loadMod({ db, fs }) {
  const el = $('#modList'); if (!el) return;
  const pq = await fs.getDocs(fs.query(fs.collection(db, 'ff_questions'), fs.where('status', '==', 'pending'), fs.limit(50))).catch(() => null);
  // Pending answers, question by question (a collection-group query would need rules outside the ff_ block).
  const pub = await fs.getDocs(fs.query(fs.collection(db, 'ff_questions'), fs.where('status', '==', 'approved'), fs.limit(100))).catch(() => null);
  const per = await Promise.all((pub?.docs || []).map(q => fs.getDocs(fs.query(fs.collection(q.ref, 'answers'), fs.where('status', '==', 'pending'), fs.limit(20))).catch(() => null)));
  const pa = { docs: per.flatMap(x => x?.docs || []) };
  const item = (path, text, who, parent = '') => `<div class="card panel mod-item"><b>${esc(text)}</b><small>${esc(who)}</small><div class="row-btns">
    <button class="btn btn-primary sm" type="button" data-mod="${path}|approved|${parent}">${esc(L.h.modApprove)}</button><button class="btn btn-outline sm" type="button" data-mod="${path}|hidden|">${esc(L.h.modHide)}</button></div></div>`;
  const rows = [...(pq?.docs || []).map(d => item(d.ref.path, d.data().text, d.data().name)),
    ...pa.docs.map(d => item(d.ref.path, d.data().text, d.data().name, d.ref.parent.parent.path))];
  if ($('#modList')) el.innerHTML = rows.join('') || `<p class="muted">${esc(L.h.modNone)}</p>`;
}
