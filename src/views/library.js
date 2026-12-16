import { getState, toggleFavorite } from '../store.js';
import { t, num } from '../i18n.js';
import { esc, icon, copyText, debounce } from '../ui.js';
import { loadLibrary, routeForPrompt, flagsForPrompt } from '../data/library.js';
import { LIMITS } from '../engine/knowledge.js';
import { LIBRARY_SONIC_FILTERS } from '../engine/palettes.js';
import { openNewSongModal } from './shared.js';

const PAGE = 30;
// Keep filters while navigating away and back within the session.
const mem = { coll: 'all', cat: '', q: '', sort: 'order', sonic: '' };

export function render(root, params) {
  if (params.sonic != null && LIBRARY_SONIC_FILTERS.some((f) => f.id === params.sonic)) {
    mem.sonic = params.sonic;
    if (params.sonic) { mem.cat = ''; mem.coll = 'all'; }
  }
  if (params.cat) { mem.cat = params.cat; mem.coll = params.cat[0]; if (!params.sonic) mem.sonic = ''; }

  const sonicIcon = (id) => (id.startsWith('g-') ? 'guitar' : id.startsWith('s-') ? 'strings' : id === 'ar-khaleeji' ? 'globe' : '');

  root.innerHTML = `
  <section class="view library">
    <header class="page-head">
      <div><p class="eyebrow">${t('Producer brief library', 'مكتبة موجزات المنتج')}</p><h1>${t('Prompt Library', 'مكتبة الأوامر')}</h1>
        <p class="lede">${t('800 ready Style Box briefs from your two volumes, grouped into 40 genre families with their recommended Exclude Styles. Filter by guitar, strings or Arabic/Khaleeji sound, copy one, or start a song from it.', '٨٠٠ موجز جاهز لصندوق الأسلوب من مجلديك، موزعة على ٤٠ عائلة موسيقية مع الاستبعادات الموصى بها. صفِّ بالجيتار أو الوتريات أو الطابع العربي/الخليجي، وانسخ أحدها أو ابدأ منه أغنية.')}</p></div>
    </header>
    <div class="toolbar">
      <label class="input-icon toolbar-search">${icon('search')}<input class="input" id="lib-search" type="search" value="${esc(mem.q)}" placeholder="${t('Search genre, guitar, strings, mood…', 'ابحث بالنوع أو الجيتار أو الوتريات أو المزاج…')}" autocomplete="off" /></label>
      <div class="seg" id="lib-coll">
        ${[['all', 'All', 'الكل'], ['A', 'Vol. 1', 'المجلد ١'], ['B', 'Vol. 2', 'المجلد ٢'], ['fav', 'Favorites', 'المفضلة']].map(([id, en, ar]) => `<button type="button" data-coll="${id}" id="lib-coll-${id}" class="${mem.coll === id ? 'on' : ''}">${t(en, ar)}</button>`).join('')}
      </div>
      <select class="select lib-sort" id="lib-sort" aria-label="${t('Sort', 'ترتيب')}">
        <option value="order" ${mem.sort === 'order' ? 'selected' : ''}>${t('Book order', 'ترتيب الكتاب')}</option>
        <option value="short" ${mem.sort === 'short' ? 'selected' : ''}>${t('Shortest first', 'الأقصر أولاً')}</option>
        <option value="long" ${mem.sort === 'long' ? 'selected' : ''}>${t('Longest first', 'الأطول أولاً')}</option>
      </select>
    </div>
    <div class="sonic-strip" id="lib-sonic" role="group" aria-label="${t('Filter by sonic texture', 'تصفية بالطابع الصوتي والآلات')}">
      ${LIBRARY_SONIC_FILTERS.map((f) => {
        const ic = sonicIcon(f.id);
        return `<button type="button" class="chip ${mem.sonic === f.id ? 'on' : ''}" data-sonic="${f.id}" id="lib-sonic-${f.id || 'all'}">${ic ? icon(ic) : ''}${esc(t(f.en, f.ar))}</button>`;
      }).join('')}
    </div>
    <div class="library-layout">
      <nav class="cat-rail card" id="lib-cats" aria-label="${t('Genre families', 'العائلات الموسيقية')}"><div class="view-loading"><span class="spinner"></span></div></nav>
      <div class="lib-main">
        <div id="lib-cat-info"></div>
        <div class="row-between lib-count"><span class="faint small" id="lib-count"></span></div>
        <div id="lib-results" class="prompt-grid"></div>
        <div class="lib-more"><button class="btn btn-ghost" id="lib-more" type="button" hidden>${t('Load more', 'تحميل المزيد')}</button></div>
      </div>
    </div>
  </section>`;

  const q = (s) => root.querySelector(s);
  let lib = null;
  let shown = PAGE;
  let hits = [];

  const activeSonic = () => LIBRARY_SONIC_FILTERS.find((f) => f.id === mem.sonic) || LIBRARY_SONIC_FILTERS[0];

  const filtered = () => {
    const favs = new Set(getState().favorites);
    const terms = mem.q.toLowerCase().split(/\s+/).filter(Boolean);
    const sonic = activeSonic();
    let list = lib.prompts.filter((p) => {
      if (mem.coll === 'fav' && !favs.has(p.id)) return false;
      if ((mem.coll === 'A' || mem.coll === 'B') && p.collection !== mem.coll) return false;
      if (mem.cat && p.cat !== mem.cat) return false;
      if (!sonic.match(p)) return false;
      return terms.every((w) => p.search.includes(w));
    });
    if (mem.sort === 'short') list = [...list].sort((a, b) => a.chars - b.chars);
    if (mem.sort === 'long') list = [...list].sort((a, b) => b.chars - a.chars);
    return list;
  };

  const drawCats = () => {
    const cats = lib.categories.filter((c) => mem.coll === 'all' || mem.coll === 'fav' || c.collection === mem.coll);
    const favs = new Set(getState().favorites);
    const sonic = activeSonic();
    const countsByCat = {};
    for (const p of lib.prompts) {
      if ((mem.coll !== 'fav' || favs.has(p.id)) && sonic.match(p)) countsByCat[p.cat] = (countsByCat[p.cat] || 0) + 1;
    }
    q('#lib-cats').innerHTML = `
      <button type="button" class="cat-item ${!mem.cat ? 'on' : ''}" data-cat="" id="lib-cat-all"><span>${t('All families', 'كل العائلات')}</span></button>
      ${cats.map((c) => `<button type="button" class="cat-item ${mem.cat === c.id ? 'on' : ''}" data-cat="${c.id}" id="lib-cat-${c.id}" title="${esc(c.name)}">
        <span class="cat-id mono" dir="ltr">${c.collection === 'A' ? 'I' : 'II'}·${num(c.index)}</span><span class="cat-name" dir="auto">${esc(c.name)}</span><b class="cat-n">${num(countsByCat[c.id] || 0)}</b></button>`).join('')}`;
  };

  const drawInfo = () => {
    const c = mem.cat && lib.catMap[mem.cat];
    if (!c) { q('#lib-cat-info').innerHTML = ''; return; }
    const notes = (c.notes || []).filter((n) => !/^Recommended Exclude/i.test(n));
    q('#lib-cat-info').innerHTML = `
      <section class="cat-info card">
        <div><p class="eyebrow">${c.collection === 'A' ? t('Volume 1', 'المجلد ١') : t('Volume 2', 'المجلد ٢')} · ${t('Family', 'عائلة')} ${num(c.index)}</p><h2>${esc(c.name)}</h2>
          ${notes.length ? `<ul class="cat-notes">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</div>
        ${c.exclude ? `<div class="cat-exclude"><span class="eyebrow">${t('Recommended Exclude Styles', 'الاستبعادات الموصى بها')}</span><code dir="ltr">${esc(c.exclude)}</code>
          <button class="btn btn-xs" id="lib-copy-ex" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button></div>` : ''}
      </section>`;
    q('#lib-copy-ex')?.addEventListener('click', (e) => copyText(c.exclude, 'Exclude Styles', e.currentTarget));
  };

  const card = (p, favs) => {
    const c = lib.catMap[p.cat];
    const tone = p.chars >= LIMITS.styleMin && p.chars <= LIMITS.styleIdeal ? 'green' : p.chars > LIMITS.styleMax ? 'red' : '';
    return `<article class="prompt-card" data-id="${p.id}">
      <header class="row-between"><h3 dir="auto">${esc(p.title)}</h3>
        <button class="icon-btn ${favs.has(p.id) ? 'on' : ''}" data-act="fav" type="button" id="lib-fav-${p.id}" aria-pressed="${favs.has(p.id)}" title="${t('Favorite', 'مفضلة')}">${icon('star')}</button></header>
      <p class="faint small prompt-cat">${esc(c?.name || '')}</p>
      <p class="prompt-text mono" dir="ltr">${esc(p.text)}</p>
      <footer class="row-between">
        <span class="faint small mono"><span class="${tone}">${num(p.chars)}</span> ${t('chars', 'حرف')} · ${p.id}</span>
        <span class="row"><button class="btn btn-xs btn-ghost" data-act="copy" type="button" id="lib-copy-${p.id}">${icon('copy')}${t('Copy', 'نسخ')}</button>
          <button class="btn btn-xs" data-act="start" type="button" id="lib-start-${p.id}">${icon('plus')}${t('Start song', 'ابدأ أغنية')}</button></span>
      </footer>
    </article>`;
  };

  const drawResults = (reset = true) => {
    if (reset) { shown = PAGE; hits = filtered(); }
    const favs = new Set(getState().favorites);
    q('#lib-count').textContent = t(`${hits.length} prompt${hits.length === 1 ? '' : 's'}`, `${num(hits.length)} أمر`);
    q('#lib-results').innerHTML = hits.length
      ? hits.slice(0, shown).map((p) => card(p, favs)).join('')
      : `<div class="empty card">${icon(mem.coll === 'fav' ? 'star' : 'search')}<p>${mem.coll === 'fav' ? t('No favorites yet — star prompts to collect them here.', 'لا مفضلات بعد — ميّز الأوامر بنجمة لتجمعها هنا.') : t('No prompts match. Try clearing a filter or using fewer words.', 'لا أوامر مطابقة. جرّب إلغاء أحد الفلاتر أو استخدام كلمات أقل.')}</p></div>`;
    q('#lib-more').hidden = shown >= hits.length;
  };

  const drawAll = () => { drawCats(); drawInfo(); drawResults(); };

  let alive = true;
  loadLibrary().then((data) => {
    if (!alive) return;
    lib = data;
    if (mem.cat && !lib.catMap[mem.cat]) mem.cat = '';
    drawAll();
  }).catch((err) => {
    if (!alive) return;
    q('#lib-cats').innerHTML = '';
    q('#lib-results').innerHTML = `<div class="empty card">${icon('alert')}<p>${esc(t('Could not load prompt library', 'تعذر تحميل مكتبة الأوامر'))}: ${esc(err.message)}</p></div>`;
  });

  q('#lib-search').addEventListener('input', debounce((e) => { mem.q = e.target.value.trim(); if (lib) drawResults(); }, 140));
  q('#lib-sort').addEventListener('change', (e) => { mem.sort = e.target.value; if (lib) drawResults(); });
  q('#lib-sonic').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sonic]');
    if (!b || !lib) return;
    mem.sonic = b.dataset.sonic;
    root.querySelectorAll('#lib-sonic [data-sonic]').forEach((x) => x.classList.toggle('on', x === b));
    drawAll();
  });
  q('#lib-coll').addEventListener('click', (e) => {
    const b = e.target.closest('[data-coll]');
    if (!b || !lib) return;
    mem.coll = b.dataset.coll;
    if (mem.cat && (mem.coll === 'A' || mem.coll === 'B') && mem.cat[0] !== mem.coll) mem.cat = '';
    root.querySelectorAll('#lib-coll button').forEach((x) => x.classList.toggle('on', x === b));
    drawAll();
  });
  q('#lib-cats').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b || !lib) return;
    mem.cat = b.dataset.cat;
    root.querySelectorAll('.cat-item').forEach((x) => x.classList.toggle('on', x === b));
    drawInfo(); drawResults();
    if (window.innerWidth < 960) q('.lib-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  q('#lib-more').addEventListener('click', () => { shown += PAGE; drawResults(false); });
  q('#lib-results').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn || !lib) return;
    const p = lib.prompts.find((x) => x.id === btn.closest('[data-id]').dataset.id);
    if (btn.dataset.act === 'copy') copyText(p.text, t('Prompt', 'الأمر'), btn);
    if (btn.dataset.act === 'fav') {
      toggleFavorite(p.id);
      const on = getState().favorites.includes(p.id);
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on);
      if (mem.coll === 'fav') drawAll();
    }
    if (btn.dataset.act === 'start') {
      const c = lib.catMap[p.cat];
      openNewSongModal({ title: p.title, style: p.text, exclude: c?.exclude || '', sourcePromptId: p.id, route: routeForPrompt(p), ...flagsForPrompt(p) });
    }
  });
  return () => { alive = false; };
}
