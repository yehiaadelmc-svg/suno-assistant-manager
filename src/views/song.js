import { getSong, patchSong } from '../store.js';
import { t, num } from '../i18n.js';
import { esc, icon } from '../ui.js';
import { label, LANGS, ROUTES, songScores, counts } from './shared.js';

const TABS = [
  { id: 'overview', icon: 'overview', en: 'Overview', ar: 'نظرة عامة' },
  { id: 'style', icon: 'sliders', en: 'Style Box', ar: 'صندوق الأسلوب' },
  { id: 'lyrics', icon: 'lyrics', en: 'Lyrics', ar: 'الكلمات' },
  { id: 'settings', icon: 'compass', en: 'Settings advisor', ar: 'مستشار الإعدادات' },
  { id: 'takes', icon: 'takes', en: 'Takes', ar: 'النسخ' },
  { id: 'pack', icon: 'pack', en: 'Paste pack', ar: 'حزمة اللصق' },
];

const tabs = {
  overview: () => import('./song/overview.js'),
  style: () => import('./song/style.js'),
  lyrics: () => import('./song/lyrics.js'),
  settings: () => import('./song/settings.js'),
  takes: () => import('./song/takes.js'),
  pack: () => import('./song/pack.js'),
};

export function render(root, params) {
  const song = getSong(params.id);
  if (!song) {
    root.innerHTML = `<section class="view"><div class="empty card">${icon('songs')}<h1>${t('Song not found', 'الأغنية غير موجودة')}</h1><p class="muted">${t('It may have been deleted from this browser.', 'ربما حُذفت من هذا المتصفح.')}</p><a class="btn btn-primary" href="#/songs">${t('Back to songs', 'العودة للأغاني')}</a></div></section>`;
    return;
  }
  const tab = TABS.some((x) => x.id === params.tab) ? params.tab : 'overview';

  const badgeFor = (id) => {
    const sc = songScores(song);
    if (id === 'style' && song.style) { const c = counts(sc.st.findings); return c.error ? `<span class="badge badge-red">${num(c.error)}</span>` : ''; }
    if (id === 'lyrics' && song.lyrics) { const c = counts(sc.ly.findings); return c.error ? `<span class="badge badge-red">${num(c.error)}</span>` : ''; }
    if (id === 'takes' && song.versions.length) return `<span class="badge">${num(song.versions.length)}</span>`;
    return '';
  };

  const headBadges = () => `
          <span class="badge">${esc(label(LANGS, song.language))}</span>
          <span class="badge ${song.route === 'firewall' ? 'badge-amber' : song.route === 'regional' ? 'badge-blue' : ''}">${esc(label(ROUTES, song.route))}</span>
          ${song.voiceAttached ? `<span class="badge">${icon('mic')}${t('Voice', 'بصمة')}</span>` : ''}
          ${song.karaoke ? '<span class="badge">-1</span>' : ''}
          ${song.duet ? `<span class="badge">${t('Duet', 'ثنائي')}</span>` : ''}`;

  root.innerHTML = `
  <section class="view song-view">
    <header class="song-head">
      <a class="back-link" href="#/songs" id="song-back">${icon('back', 'flip-rtl')}${t('Songs', 'الأغاني')}</a>
      <h1 class="sr-only" id="song-h1">${esc(song.title || t('Untitled song', 'أغنية بلا عنوان'))}</h1>
      <div class="song-title-row">
        <input class="title-input" id="song-title" value="${esc(song.title)}" placeholder="${t('Untitled song', 'أغنية بلا عنوان')}" dir="auto" aria-label="${t('Song title', 'عنوان الأغنية')}" />
        <div class="row song-badges" id="song-badges">${headBadges()}
        </div>
      </div>
      <nav class="tabs" aria-label="${t('Song sections', 'أقسام الأغنية')}" id="song-tabs">
        ${TABS.map((x) => `<a class="tab ${x.id === tab ? 'active' : ''}" href="#/song/${esc(song.id)}/${x.id}" id="song-tab-${x.id}">${icon(x.icon)}<span>${t(x.en, x.ar)}</span><span data-badge="${x.id}">${badgeFor(x.id)}</span></a>`).join('')}
      </nav>
    </header>
    <div id="song-tab-body"><div class="view-loading"><span class="spinner"></span></div></div>
  </section>`;

  root.querySelector('#song-title').addEventListener('input', (e) => {
    patchSong(song.id, { title: e.target.value });
    const h1 = root.querySelector('#song-h1');
    if (h1) h1.textContent = e.target.value || t('Untitled song', 'أغنية بلا عنوان');
    document.title = `${e.target.value || t('Untitled song', 'أغنية بلا عنوان')} · Suno Assistant Manager`;
  });

  const refreshBadges = () => {
    TABS.forEach((x) => { const el = root.querySelector(`[data-badge="${x.id}"]`); if (el) el.innerHTML = badgeFor(x.id); });
    const hb = root.querySelector('#song-badges');
    if (hb) hb.innerHTML = headBadges();
  };

  let alive = true;
  let tabCleanup = null;
  const body = root.querySelector('#song-tab-body');
  tabs[tab]().then((mod) => {
    if (!alive) return;
    body.innerHTML = '';
    tabCleanup = mod.render(body, song, { refreshBadges });
  }).catch((err) => {
    if (!alive) return;
    body.innerHTML = `<div class="card empty">${icon('alert')}<h2>${t('Could not load this tab', 'تعذر تحميل هذا القسم')}</h2><p class="muted">${esc(err.message)}</p></div>`;
  });

  return () => { alive = false; if (typeof tabCleanup === 'function') tabCleanup(); };
}
