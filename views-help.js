// Help: government schemes, market price links, free experts to ask, official places to buy inputs,
// and the Crop doctor (pick a crop, then what you see). Also the WhatsApp share used on crop and recipe pages.
// Data is in data-help.js (English and Tamil side by side); interface text is L.h (i18n-more.js).

const hx = o => (o ? o[LANG] || o.en : '');
const helpNav = on => subnav([['overview', '#/help', L.h.nav.overview], ['ask', '#/help/ask', L.h.nav.ask], ['community', '#/help/community', L.h.nav.community], ['schemes', '#/help/schemes', L.h.nav.schemes], ['prices', '#/help/prices', L.h.nav.prices],
  ['expert', '#/help/expert', L.h.nav.expert], ['buy', '#/help/buy', L.h.nav.buy]], on, L.tabs.help);
const checkedOn = () => new Date(HELP_CHECKED + 'T00:00').toLocaleDateString(L.locale, { day: 'numeric', month: 'long', year: 'numeric' });
const checkedNote = () => `<p class="sample-note">${icon('alert')}<span>${esc(L.h.checked(checkedOn()))}</span></p>`;
const extLink = (url, text, cls = 'btn btn-outline sm') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}<span aria-hidden="true">&nbsp;↗</span></a>`;
const telLink = (num, show, cls = 'btn btn-primary sm') => `<a class="${cls}" href="tel:${esc(num)}">${icon('phone')}${esc(L.h.call(show))}</a>`;

/* ---------- Share on WhatsApp (no server: the farmer's own WhatsApp does the sharing) ---------- */
const shareBase = () => (location.protocol === 'https:' ? location.origin + location.pathname.replace(/index\.html$/, '') : 'https://farmerfriend.vercel.app/');
const waHref = text => 'https://wa.me/?text=' + encodeURIComponent(text);
function shareRow(text) {
  return `<div class="share-row"><a class="btn btn-wa sm" href="${esc(waHref(text))}" target="_blank" rel="noopener">${icon('chat')}${esc(L.h.share)}</a>${
    navigator.share ? `<button type="button" class="btn btn-outline sm" data-share="${esc(text)}">${icon('share')}${esc(L.h.shareOther)}</button>` : ''}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-share]'); if (!b) return;
  navigator.share({ text: b.dataset.share }).catch(() => {});
});
const cropShareText = c => L.h.shareCrop(c.name, (c.tips || []).slice(0, 2), shareBase() + '#/crop/' + c.id);
const inputShareText = o => L.h.shareInput(o.name, o.summary || '', shareBase() + '#/organic/' + o.id);

/* ---------- Overview ---------- */
function viewHelp() {
  const card = (href, ic, title, sub) => `<a class="card glance-card help-card" href="${href}"><span class="org-icon">${icon(ic)}</span><div><b>${esc(title)}</b><small>${esc(sub)}</small></div>${icon('next')}</a>`;
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.title)}</h1><p class="page-lede">${esc(L.h.lede)}</p>
    ${helpNav('overview')}
    <section class="card panel call-card"><div class="panel-head"><div><h2>${esc(L.h.kccTitle)}</h2><p>${esc(hx(EXPERTS[0].what))}</p></div></div>
      <div class="row-btns">${telLink(EXPERTS[0].phone, EXPERTS[0].show)}</div></section>
    <div class="help-grid">
      ${card('#/doctor', 'bug', L.h.doctor, L.h.doctorSub)}
      ${card('#/help/ask', 'chat', L.h.askTitle, L.h.askSub)}
      ${card('#/help/community', 'help', L.h.commTitle, L.h.commSub)}
      ${card('#/help/schemes', 'shield', L.h.nav.schemes, L.h.schemesSub(SCHEMES.length))}
      ${card('#/help/prices', 'scale', L.h.nav.prices, L.h.pricesSub)}
      ${card('#/help/expert', 'phone', L.h.nav.expert, L.h.expertSub)}
      ${card('#/help/buy', 'sprout', L.h.nav.buy, L.h.buySub)}
    </div>
    ${disclaimerHtml()}
  </div>`;
}

/* ---------- Schemes ---------- */
function schemeCard(s) {
  const share = L.h.shareScheme(hx(s.name), hx(s.gives), s.link);
  return `<details class="card scheme" id="scheme-${s.id}">
    <summary><span class="tile">${icon(s.level === 'tn' ? 'pin' : 'shield')}</span><div class="grow"><b>${esc(hx(s.name))}</b><small>${esc(L.h.level[s.level])}</small></div>${icon('next', 'chev')}</summary>
    <div class="scheme-body">
      <h3>${esc(L.h.gives)}</h3><p>${esc(hx(s.gives))}</p>
      <h3>${esc(L.h.who)}</h3><p>${esc(hx(s.who))}</p>
      <h3>${esc(L.h.how)}</h3><p>${esc(hx(s.how))}</p>
      <div class="row-btns">${extLink(s.link, L.h.officialSite, 'btn btn-primary sm')}${s.phone ? telLink(s.phone, s.phone, 'btn btn-outline sm') : ''}</div>
      ${shareRow(share)}
      <p class="muted fine">${esc(L.h.checkedShort(checkedOn()))}</p>
      <ul class="refs compact">${s.refs.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${icon('next')}<span><b>${esc(t)}</b><small>${esc(hostOf(u))}</small></span></a></li>`).join('')}</ul>
    </div>
  </details>`;
}
function viewSchemes() {
  const lv = k => SCHEMES.filter(s => s.level === k);
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.nav.schemes)}</h1><p class="page-lede">${esc(L.h.schemesLede)}</p>
    ${helpNav('schemes')}
    ${checkedNote()}
    <section class="section"><div class="section-head"><div><h2>${esc(L.h.level.central)}</h2></div></div><div class="scheme-list">${lv('central').map(schemeCard).join('')}</div></section>
    <section class="section"><div class="section-head"><div><h2>${esc(L.h.level.tn)}</h2></div></div><div class="scheme-list">${lv('tn').map(schemeCard).join('')}</div></section>
  </div>`;
}

/* ---------- Market prices (links only: no prices are shown or made up) ---------- */
function viewPrices() {
  const pick = store.get('priceCrop', '');
  const c = pick && cropById(pick);
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.nav.prices)}</h1><p class="page-lede">${esc(L.h.pricesLede)}</p>
    ${helpNav('prices')}
    <section class="card panel"><label class="field"><span>${esc(L.h.pricesPick)}</span>
      <select id="priceCrop"><option value="">${esc(L.h.anyCrop)}</option>${CROPS.filter(x => !x.custom).map(x => `<option value="${x.id}" ${x.id === pick ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
      ${c ? `<p class="price-hint">${icon('search')}<span>${esc(L.h.searchFor(enName(c.id).split(' (')[0]))}</span></p>` : ''}</section>
    ${liveMandiHtml(c)}
    <ul class="card rows link-rows">${PRICE_LINKS.map(p => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener"><span class="tile">${icon('scale')}</span><div><b>${esc(hx(p.name))}</b><small>${esc(hx(p.how))}</small></div><span aria-hidden="true" class="ext">↗</span></a></li>`).join('')}</ul>
    <p class="muted fine">${esc(L.h.pricesNote)}</p>
  </div>`;
}
function bindPrices() {
  $('#priceCrop').addEventListener('change', e => { store.set('priceCrop', e.target.value); rerender(); });
  bindLiveMandi();
}

/* ---------- Ask an expert ---------- */
function viewExpert() {
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.nav.expert)}</h1><p class="page-lede">${esc(L.h.expertLede)}</p>
    ${helpNav('expert')}
    <div class="scheme-list">${EXPERTS.map(x => `<section class="card panel expert"><div class="panel-head"><div><h2>${esc(hx(x.name))}</h2><p>${esc(hx(x.what))}</p></div></div>
      <div class="row-btns">${x.phone ? telLink(x.phone, x.show) : ''}${x.url ? extLink(x.url, L.h.officialSite) : ''}</div>
      <p class="muted fine src-line">${esc(L.h.source)}: ${x.refs.map(([t, u]) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p></section>`).join('')}</div>
    <p class="muted fine">${esc(L.h.checked(checkedOn()))}</p>
  </div>`;
}

/* ---------- Buy inputs ---------- */
function viewBuy() {
  return `<div class="fade-in">
    <h1 class="page-title">${esc(L.h.nav.buy)}</h1><p class="page-lede">${esc(L.h.buyLede)}</p>
    ${helpNav('buy')}
    <div class="scheme-list">${BUY_LINKS.map(x => `<section class="card panel"><div class="panel-head"><div><h2>${esc(hx(x.name))}</h2><p>${esc(hx(x.what))}</p></div></div>
      <div class="row-btns">${extLink(x.url, L.h.officialSite)}</div>
      <p class="muted fine src-line">${esc(L.h.source)}: ${x.refs.map(([t, u]) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</p></section>`).join('')}</div>
    <section class="card panel" style="margin-top:16px"><div class="panel-head"><div><h2>${esc(L.h.makeOwn)}</h2><p>${esc(L.h.makeOwnSub)}</p></div></div>
      <div class="row-btns"><a class="btn btn-outline sm" href="#/organic">${icon('leaf')}${esc(L.cropsNav.compost)}</a></div></section>
    <p class="muted fine">${esc(L.h.checked(checkedOn()))}</p>
  </div>`;
}

/* ---------- Crop doctor ---------- */
const enPests = id => (BASE.crops.find(c => c.id === id) || cropById(id) || {}).pests || [];
function viewDoctor(cropId, groupId) {
  const c = cropId && cropById(cropId);
  const groups = c ? FFDoctor.forCrop(enPests(c.id)) : [];
  const g = c && groups.find(x => x.id === groupId);
  const G = id => DOCTOR_GROUPS[id];
  let body = '';
  if (!c) {
    body = `<section class="section"><div class="section-head"><div><h2>${esc(L.h.pickCrop)}</h2></div></div>
      <form class="search" id="docSearch" role="search">${icon('search')}<input id="dq" type="search" placeholder="${esc(L.searchPh)}" autocomplete="off" aria-label="${esc(L.h.pickCrop)}"></form>
      <div class="doc-crops" id="docCrops">${CROPS.filter(x => !x.custom).map(x => `<a class="pill" href="#/doctor/${x.id}" data-n="${esc((x.name + ' ' + enName(x.id) + ' ' + (x.ta || '')).toLowerCase())}">${photo(x.id)}${esc(x.name)}</a>`).join('')}</div></section>`;
  } else {
    const pests = c.pests, media = (MEDIA.pests || {})[c.id] || [];
    const chip = x => `<a class="chip ${x.id === groupId ? 'on' : ''}" href="#/doctor/${c.id}/${x.id}" ${x.id === groupId ? 'aria-current="true"' : ''}>${esc(hx(G(x.id).name))} · ${x.items.length}</a>`;
    const problem = i => { const [n, t] = pests[i], ph = media[i];
      const lb = ph ? LB.push({ ...ph, caption: n }) - 1 : -1;
      return `<div class="pest${ph ? ' has-photo' : ''}">${ph ? `<button type="button" class="pest-photo" data-lb="${lb}" aria-label="${esc(L.openPhoto)}: ${esc(n)}"><img src="${esc(ph.thumb || ph.src)}" alt="" loading="lazy" onerror="this.parentNode.remove()"></button>` : ''}<b>${ph ? '' : icon('bug')}${esc(n)}</b><p><span class="what-do">${esc(L.h.whatToDo)}:</span> ${esc(t)}</p></div>`; };
    body = `<div class="doc-crop card"><span class="doc-photo">${photo(c.id)}</span><div class="grow"><b>${esc(c.name)}</b><small>${esc(altName(c))}</small></div><a class="link" href="#/doctor">${esc(L.h.change)}</a></div>
      <section class="section"><div class="section-head"><div><h2>${esc(L.h.pickSym)}</h2></div></div>
        <div class="sym-list">${groups.map(x => `<a class="card sym ${x.id === groupId ? 'on' : ''}" href="#/doctor/${c.id}/${x.id}"><span class="tile">${icon(G(x.id).icon)}</span><div><b>${esc(hx(G(x.id).name))}</b><small>${esc(hx(G(x.id).look))}</small></div><span class="badge">${x.items.length}</span></a>`).join('')}</div>
      </section>
      ${g ? `<section class="section" id="docResult"><div class="section-head"><div><h2>${esc(L.h.likely(g.items.length))}</h2><p>${esc(hx(G(g.id).name))}</p></div></div>
        <div class="chips scroll">${groups.map(chip).join('')}</div>
        <div class="card pests" style="margin-top:12px">${g.items.map(problem).join('')}</div>
        ${shareRow(L.h.shareDoctor(c.name, g.items.map(i => pests[i][0] + ': ' + pests[i][1]), shareBase() + '#/doctor/' + c.id + '/' + g.id))}
        <div class="row-btns"><a class="btn btn-outline sm" href="#/crop/${c.id}">${icon('leaf')}${esc(L.h.openGuide)}</a><a class="btn btn-outline sm" href="#/organic/neemastra">${icon('flask')}${esc(inputById('neemastra').name)}</a></div>
      </section>` : ''}`;
  }
  return `<div class="fade-in">
    ${cropsNav('doctor')}
    <h1 class="page-title">${esc(L.h.doctor)}</h1><p class="page-lede">${esc(L.h.doctorLede)}</p>
    ${body}
    <section class="card panel call-card unsure"><div class="panel-head"><div><h2>${esc(L.h.unsure)}</h2><p>${esc(L.h.noPhotoId)}</p></div></div>
      <div class="row-btns">${telLink(EXPERTS[0].phone, EXPERTS[0].show)}<a class="btn btn-outline sm" href="#/help/expert">${esc(L.h.nav.expert)}</a></div></section>
    ${c ? sourcesBlock(SOURCES.crops[c.id] || []) : ''}
    <section class="section"><div class="section-head"><div><h2>${esc(L.h.doctorRefs)}</h2></div></div><div class="card">${sourceLinks(DOCTOR_REFS)}</div></section>
    ${disclaimerHtml()}
  </div>`;
}
function bindDoctor(cropId, groupId) {
  const f = $('#docSearch');
  if (f) {
    f.addEventListener('submit', e => e.preventDefault());
    $('#dq').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase();
      document.querySelectorAll('#docCrops .pill').forEach(p => { p.hidden = !!q && !p.dataset.n.includes(q); }); });
  }
  if (groupId && $('#docResult')) setTimeout(() => $('#docResult').scrollIntoView({ block: 'start' }), 0);
}
