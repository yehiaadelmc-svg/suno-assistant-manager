import './styles/index.css';
import './styles/components.css';
import './styles/views.css';
import { getState, update, subscribe } from './store.js';
import { setLang, lang, locale, t, onLang, num } from './i18n.js';
import { icon, logo, esc } from './ui.js';
import { nextLowLoad } from './engine/advisor.js';
import { openCommandPalette } from './views/commandPalette.js';

const views = {
  home: () => import('./views/home.js'),
  songs: () => import('./views/songs.js'),
  song: () => import('./views/song.js'),
  library: () => import('./views/library.js'),
  playbook: () => import('./views/playbook.js'),
  credits: () => import('./views/credits.js'),
  settings: () => import('./views/settings.js'),
};

const NAV = [
  { id: 'home', href: '#/', icon: 'home', en: 'Desk', ar: 'المكتب', shortEn: 'Desk', shortAr: 'المكتب' },
  { id: 'songs', href: '#/songs', icon: 'songs', en: 'Songs', ar: 'الأغاني', shortEn: 'Songs', shortAr: 'الأغاني' },
  { id: 'library', href: '#/library', icon: 'library', en: 'Prompt Library', ar: 'مكتبة الأوامر', shortEn: 'Library', shortAr: 'المكتبة' },
  { id: 'playbook', href: '#/playbook', icon: 'playbook', en: 'Playbook', ar: 'دليل الإصلاح', shortEn: 'Playbook', shortAr: 'الدليل' },
  { id: 'credits', href: '#/credits', icon: 'credits', en: 'Credits', ar: 'الأرصدة', shortEn: 'Credits', shortAr: 'الأرصدة' },
  { id: 'settings', href: '#/settings', icon: 'settings', en: 'Settings', ar: 'الإعدادات', shortEn: 'Settings', shortAr: 'الإعدادات' },
];

const app = document.getElementById('app');
let controller = null;
let renderToken = 0;
let shellMounted = false;
let preloaded = false;

function parseRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = hash.split('?');
  const parts = path.split('/').filter(Boolean);
  const params = Object.fromEntries(new URLSearchParams(query));
  const name = parts[0] || 'home';
  if (name === 'song') return { name: 'song', params: { ...params, id: parts[1], tab: parts[2] || 'overview' } };
  if (name === 'playbook') return { name: 'playbook', params: { ...params, tab: parts[1] || 'fix' } };
  return { name: views[name] ? name : 'home', params };
}

function windowBadge() {
  const w = nextLowLoad();
  const fmt = (d) => d.toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
  if (w.active) return `<span class="dot dot-live"></span><span>${t('Low-load window is open', 'نافذة الحمل الأدنى مفتوحة')}</span><small>${t('until', 'حتى')} ${fmt(w.end)}</small>`;
  return `<span class="dot"></span><span>${t('Next low-load window', 'نافذة الحمل الأدنى التالية')}</span><small>${fmt(w.start)} – ${fmt(w.end)}</small>`;
}

function shell(active) {
  const s = getState();
  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');
  const shortcut = isMac ? '⌘K' : 'Ctrl K';
  return `
  <aside class="sidebar" aria-label="${t('Main navigation', 'التنقل الرئيسي')}">
    <a class="brand" href="#/" id="brand-link">${logo()}<span class="brand-text"><strong>Suno Assistant</strong><em>Manager · v2.0</em></span></a>
    <button class="quick-jump-btn" id="quick-jump" type="button" aria-label="${t('Quick jump', 'انتقال سريع')}">
      ${icon('search')}<span>${t('Quick jump…', 'انتقال سريع…')}</span><kbd class="kbd">${shortcut}</kbd>
    </button>
    <nav class="nav">
      ${NAV.map((n) => `<a href="${n.href}" id="nav-${n.id}" data-nav="${n.id}" class="nav-item ${active === n.id || (active === 'song' && n.id === 'songs') ? 'active' : ''}">${icon(n.icon)}<span>${t(n.en, n.ar)}</span>${n.id === 'songs' ? `<b class="nav-count">${num(s.songs.length)}</b>` : ''}</a>`).join('')}
    </nav>
    <div class="sidebar-foot">
      <a class="window-pill" href="#/credits" id="window-pill" title="${t('Render finals 06:00–11:00 UTC (09:00–14:00 Kuwait)', 'ولّد النسخ النهائية بين 06:00–11:00 UTC (09:00–14:00 بتوقيت الكويت)')}">${windowBadge()}</a>
      <button class="lang-toggle" id="lang-toggle" type="button" aria-label="${t('Switch language', 'تغيير اللغة')}">${icon('globe')}<span>${lang() === 'ar' ? 'English' : 'العربية'}</span></button>
    </div>
  </aside>
  <header class="mobilebar">
    <a class="brand" href="#/" id="brand-link-m">${logo('lg-m')}<span class="brand-text"><strong>Suno Assistant</strong><em>Manager · v2.0</em></span></a>
    <div class="mobilebar-actions">
      <button class="mb-btn" id="quick-jump-m" type="button" aria-label="${t('Quick jump', 'انتقال سريع')}" title="${t('Quick jump', 'انتقال سريع')}">${icon('search')}</button>
      <button class="mb-btn" id="lang-toggle-m" type="button" aria-label="${t('Switch language', 'تغيير اللغة')}" title="${t('Switch language', 'تغيير اللغة')}">${icon('globe')}<span>${lang() === 'ar' ? 'EN' : 'ع'}</span></button>
      <a class="mb-btn ${active === 'settings' ? 'active' : ''}" href="#/settings" id="settings-link-m" aria-label="${t('Settings', 'الإعدادات')}" title="${t('Settings', 'الإعدادات')}">${icon('settings')}</a>
    </div>
  </header>
  <main class="main" id="main" tabindex="-1"><div class="view-loading"><span class="spinner"></span></div></main>
  <nav class="tabbar" aria-label="${t('Quick navigation', 'تنقل سريع')}">
    ${NAV.slice(0, 5).map((n) => `<a href="${n.href}" id="tab-${n.id}" data-nav="${n.id}" class="tab-item ${active === n.id || (active === 'song' && n.id === 'songs') ? 'active' : ''}">${icon(n.icon)}<span>${t(n.shortEn, n.shortAr)}</span></a>`).join('')}
  </nav>`;
}

function mountShell(active) {
  app.innerHTML = shell(active);
  shellMounted = true;
  const toggleLang = () => {
    update((st) => { st.settings.lang = lang() === 'ar' ? 'en' : 'ar'; }, 'settings');
    setLang(getState().settings.lang);
  };
  document.getElementById('lang-toggle')?.addEventListener('click', toggleLang);
  document.getElementById('lang-toggle-m')?.addEventListener('click', toggleLang);
  document.getElementById('quick-jump')?.addEventListener('click', openCommandPalette);
  document.getElementById('quick-jump-m')?.addEventListener('click', openCommandPalette);
}

function syncShellNav(active) {
  app.querySelectorAll('[data-nav]').forEach((el) => {
    const id = el.dataset.nav;
    el.classList.toggle('active', active === id || (active === 'song' && id === 'songs'));
  });
  document.getElementById('settings-link-m')?.classList.toggle('active', active === 'settings');
  const countEl = document.querySelector('#nav-songs .nav-count');
  if (countEl) countEl.textContent = num(getState().songs.length);
}

function teardownController() {
  if (!controller) return;
  try {
    if (typeof controller === 'function') controller();
    else if (typeof controller.cleanup === 'function') controller.cleanup();
  } catch { /* ignore */ }
  controller = null;
}

function schedulePreload() {
  if (preloaded) return;
  preloaded = true;
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 650));
  idle(() => {
    Object.values(views).forEach((load) => {
      load().then((m) => m.preloadSongTabs?.()).catch(() => {});
    });
  });
}

async function render({ forceShell = false, scrollTop = false } = {}) {
  const { name, params } = parseRoute();

  if (!shellMounted || forceShell) {
    teardownController();
    mountShell(name);
  } else {
    syncShellNav(name);
    // Zero-reload in-place sub-tab transitions when staying inside the same Song or Playbook
    if (name === 'song' && controller?.kind === 'song' && controller.songId === params.id) {
      controller.setTab(params.tab);
      return;
    }
    if (name === 'playbook' && controller?.kind === 'playbook') {
      controller.setTab(params.tab, params);
      return;
    }
    teardownController();
  }

  if (scrollTop) window.scrollTo({ top: 0 });

  const token = ++renderToken;
  const main = document.getElementById('main');
  try {
    const mod = await views[name]();
    if (token !== renderToken) return;
    main.innerHTML = '';
    const c = mod.render(main, params);
    controller = c || null;
    const tabs = main.querySelector('.tabs');
    const act = tabs?.querySelector('.tab.active');
    if (tabs && act && tabs.scrollWidth > tabs.clientWidth) {
      const tr = tabs.getBoundingClientRect();
      const ar = act.getBoundingClientRect();
      tabs.scrollBy({ left: ar.left + ar.width / 2 - (tr.left + tr.width / 2) });
    }
    main.classList.remove('enter');
    void main.offsetWidth;
    main.classList.add('enter');
    schedulePreload();
  } catch (err) {
    console.error(err);
    main.innerHTML = `<div class="empty"><h1>${t('Something went wrong', 'حدث خطأ')}</h1><p class="muted">${esc(err.message)}</p><a class="btn btn-primary" href="#/" id="err-back-desk">${t('Back to desk', 'العودة للمكتب')}</a></div>`;
  }
}

function updateTitle() {
  const { name, params } = parseRoute();
  if (name === 'song') {
    const s = getState().songs.find((x) => x.id === params.id);
    if (s) { document.title = `${s.title || t('Untitled song', 'أغنية بلا عنوان')} · Suno Assistant Manager`; return; }
  }
  const nav = NAV.find((n) => n.id === name);
  document.title = `${nav ? t(nav.en, nav.ar) + ' · ' : ''}Suno Assistant Manager`;
}

window.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
  }
});

setLang(getState().settings.lang);
onLang(() => { render({ forceShell: true }); updateTitle(); });
window.addEventListener('hashchange', () => { render({ scrollTop: true }); updateTitle(); });
subscribe((_, scope) => {
  if (scope === 'songs' || scope === 'all') {
    const c = document.querySelector('#nav-songs .nav-count');
    if (c) c.textContent = num(getState().songs.length);
  }
  if (scope === 'all') render({ forceShell: true });
});
setInterval(() => { const p = document.getElementById('window-pill'); if (p) p.innerHTML = windowBadge(); }, 60000);

render();
updateTitle();
