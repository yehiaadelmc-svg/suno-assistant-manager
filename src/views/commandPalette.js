// Quick Jump Command Palette (⌘K / Ctrl+K): instant navigation to songs,
// genre + guitar + strings starters, library sonic filters, and studio tools.

import { getState, update } from '../store.js';
import { t, L, lang, setLang } from '../i18n.js';
import { esc, icon } from '../ui.js';
import { openNewSongModal, launchQuickCoreSong, getActiveSongs } from './shared.js';
import { GENRE_PRESETS, LIBRARY_SONIC_FILTERS } from '../engine/palettes.js';
import { QUICK_STUDIO_CORES, ADAPTIVE_SPECTRAL_CLAUSES } from '../engine/taxonomy.js';

function ensureDialog() {
  let dlg = document.getElementById('cmd-modal');
  if (!dlg) {
    dlg = document.createElement('dialog');
    dlg.id = 'cmd-modal';
    dlg.className = 'modal cmd-modal';
    document.body.appendChild(dlg);
  }
  return dlg;
}

function buildItems() {
  const items = [];
  const songs = getActiveSongs();
  const m = location.hash.match(/^#\/song\/([^/?]+)/);
  const curSong = m ? songs.find((s) => s.id === m[1]) : null;

  // Quick actions
  items.push({
    id: 'act-new',
    group: t('Actions', 'إجراءات سريعة'),
    icon: 'plus',
    title: t('New song (Quick Studio Core, Genre, Guitar & Strings)', 'أغنية جديدة (نواة سريعة، نوع، جيتار ووتريات)'),
    sub: t('Start a project with the v2.0 Calibrated Studio Blueprint Architect', 'ابدأ مشروعاً بمهندس المخطط المعاير v2.0'),
    search: 'new song create blueprint architect core genre guitar strings اغنية جديدة جيتار وتريات',
    run: () => openNewSongModal(),
  });
  items.push({
    id: 'act-lang',
    group: t('Actions', 'إجراءات سريعة'),
    icon: 'globe',
    title: lang() === 'ar' ? 'Switch interface to English' : 'التبديل إلى الواجهة العربية',
    sub: lang() === 'ar' ? 'English (LTR)' : 'العربية (RTL)',
    search: 'language arabic english عربي انجليزي لغة',
    run: () => {
      update((st) => { st.settings.lang = lang() === 'ar' ? 'en' : 'ar'; }, 'settings');
      setLang(getState().settings.lang);
    },
  });

  // Current song tabs if inside a song
  if (curSong) {
    const songTitle = curSong.title || t('Current song', 'الأغنية الحالية');
    [
      ['overview', 'overview', 'Overview', 'نظرة عامة'],
      ['style', 'bolt', 'Studio Blueprint Architect · v2.0 Style Box', 'مهندس المخطط الاستوديوي · صندوق الأسلوب v2.0'],
      ['lyrics', 'lyrics', 'Lyrics, 11 Structures & Meta-Tags', 'الكلمات والهياكل الـ١١ والوسوم'],
      ['settings', 'compass', 'Calibrated S1–S10 Settings Matrix', 'مصفوفة الإعدادات المعايرة S1–S10'],
      ['takes', 'takes', 'Takes & Diagnosis', 'النسخ والتشخيص'],
      ['pack', 'pack', 'Paste Pack', 'حزمة اللصق'],
    ].forEach(([tab, ic, en, ar]) => {
      items.push({
        id: `cur-${tab}`,
        group: `${t('Current song', 'الأغنية الحالية')} · ${songTitle}`,
        icon: ic,
        title: t(en, ar),
        sub: songTitle,
        search: `${en} ${ar} ${songTitle} blueprint matrix s1 s10 guitar strings style lyrics`,
        run: () => { location.hash = `#/song/${curSong.id}/${tab}`; },
      });
    });
  }

  // Recent songs
  songs.slice(0, 8).forEach((s) => {
    const title = s.title || t('Untitled song', 'أغنية بلا عنوان');
    items.push({
      id: `song-${s.id}`,
      group: t('Songs', 'الأغاني'),
      icon: 'songs',
      title,
      sub: s.style ? s.style.slice(0, 72) + (s.style.length > 72 ? '…' : '') : t('Open song workspace', 'افتح مساحة عمل الأغنية'),
      search: `${title} ${s.style || ''} song اغنية`,
      run: () => { location.hash = `#/song/${s.id}/style`; },
    });
  });

  // 8 Quick Studio Cores (v2.0 Calibrated)
  QUICK_STUDIO_CORES.forEach((c) => {
    const prof = ADAPTIVE_SPECTRAL_CLAUSES[c.mixProfile]?.short || 'Profile A';
    items.push({
      id: `core-${c.id}`,
      group: t('Quick Studio Cores (v2.0 Calibrated)', 'أنوية الاستوديو السريعة (معايرة v2.0)'),
      icon: 'bolt',
      title: L(c.label),
      sub: `${c.model} · ${prof} · Excludes: ${c.exclude}`,
      search: `quick core blueprint ${c.label.en} ${c.label.ar} ${c.model} ${c.exclude}`,
      run: () => launchQuickCoreSong(c.id, songs[0]?.language || 'ar-eg'),
    });
  });

  // Sonic library filters (Guitars / Strings / Genres)
  LIBRARY_SONIC_FILTERS.filter((f) => f.id).forEach((f) => {
    items.push({
      id: `sonic-${f.id}`,
      group: t('800-Prompt Sonic Filters', 'فلاتر المكتبة الصوتية'),
      icon: f.id.startsWith('g-') ? 'guitar' : f.id.startsWith('s-') ? 'strings' : 'library',
      title: `${t('Browse prompts', 'تصفح أوامر')}: ${t(f.en, f.ar)}`,
      sub: t('Filter the 800-prompt library', 'تصفية مكتبة الـ٨٠٠ أمر'),
      search: `library prompts ${f.en} ${f.ar} guitar strings violin cello`,
      run: () => { location.hash = `#/library?sonic=${encodeURIComponent(f.id)}`; },
    });
  });

  // 16 Genre Blueprint Starters
  GENRE_PRESETS.forEach((g) => {
    items.push({
      id: `genre-${g.id}`,
      group: t('Start Song from Genre Blueprint', 'ابدأ أغنية من قالب نوع موسيقي'),
      icon: 'sliders',
      title: L(g.name),
      sub: L(g.sub),
      search: `genre blueprint ${g.name.en} ${g.name.ar} ${g.sub.en} ${g.sub.ar}`,
      run: () => openNewSongModal({
        route: g.route,
        language: g.id === 'khaleeji-sawt' ? 'ar-kw' : g.id === 'khaleeji-samri' ? 'ar-kh' : g.group === 'arabic' ? 'ar-eg' : 'ar',
        palette: { genre: g.id, ...g.defaults },
      }),
    });
  });

  // Workspace routes
  [
    ['nav-go-home', 'home', '#/', 'Desk', 'المكتب', 'Production overview & render window', 'لوحة الإنتاج ونافذة التوليد'],
    ['nav-go-songs', 'songs', '#/songs', 'All Songs', 'كل الأغاني', 'Manage all song projects', 'إدارة مشاريع الأغاني'],
    ['nav-go-lib', 'library', '#/library', 'Prompt Library (800)', 'مكتبة الأوامر (٨٠٠)', '40 genre families & sonic filters', '٤٠ عائلة موسيقية وفلاتر صوتية'],
    ['nav-go-pb-fix', 'scalpel', '#/playbook/fix', 'Playbook · Fix a Take', 'الدليل · أصلح نسخة', 'Symptom-to-setting prescriptions', 'تشخيص الأعراض وإصلاحها'],
    ['nav-go-pb-tools', 'layers', '#/playbook/tools', 'Playbook · Derivative Tools', 'الدليل · الأدوات الاشتقاقية', 'Extend, Cover, Persona, Remaster', 'أدوات الاشتقاق والتحسين'],
    ['nav-go-pb-master', 'wave', '#/playbook/mastering', 'Playbook · Export & Master', 'الدليل · التصدير والماستر', 'Studio 2.0 & −14 LUFS chain', 'سلسلة التصدير والماسترنغ'],
    ['nav-go-credits', 'credits', '#/credits', 'Credits & Low-Load Clock', 'الأرصدة وساعة الحمل الأدنى', 'Budget gauge & Kuwait/UTC window', 'ميزانية الأرصدة وتوقيت الكويت'],
    ['nav-go-settings', 'settings', '#/settings', 'Settings & Backup', 'الإعدادات والنسخ الاحتياطي', 'Gemini key, JSON export/import', 'مفتاح الذكاء والنسخ الاحتياطي'],
  ].forEach(([id, ic, href, en, ar, subEn, subAr]) => {
    items.push({
      id,
      group: t('Workspace', 'مساحة العمل'),
      icon: ic,
      title: t(en, ar),
      sub: t(subEn, subAr),
      search: `${en} ${ar} ${subEn} ${subAr}`,
      run: () => { location.hash = href; },
    });
  });

  return items;
}

export function openCommandPalette() {
  const mainModal = document.getElementById('modal');
  if (mainModal?.open) mainModal.close();

  const dlg = ensureDialog();
  if (dlg.open) {
    dlg.querySelector('#cmd-input')?.focus();
    return dlg;
  }

  const allItems = buildItems();
  let query = '';
  let activeIdx = 0;
  let visible = [];

  dlg.innerHTML = `
    <div class="modal-card cmd-card">
      <div class="cmd-search-row">
        ${icon('search')}
        <input class="cmd-input" id="cmd-input" type="search" autocomplete="off" spellcheck="false"
          placeholder="${t('Jump to song, genre, guitar/strings filter, or tool…', 'انتقل لأغنية أو نوع موسيقي أو فلتر جيتار/وتريات أو أداة…')}"
          aria-label="${t('Quick jump search', 'بحث الانتقال السريع')}" />
        <button type="button" class="icon-btn" id="cmd-close" aria-label="${t('Close', 'إغلاق')}">${icon('x')}</button>
      </div>
      <div class="cmd-list" id="cmd-list" role="listbox" aria-label="${t('Quick jump results', 'نتائج الانتقال السريع')}"></div>
      <footer class="cmd-foot">
        <span><kbd class="kbd">↑↓</kbd> ${t('navigate', 'تنقل')}</span>
        <span><kbd class="kbd">↵</kbd> ${t('open', 'فتح')}</span>
        <span><kbd class="kbd">Esc</kbd> ${t('close', 'إغلاق')}</span>
      </footer>
    </div>`;

  const listEl = dlg.querySelector('#cmd-list');
  const inputEl = dlg.querySelector('#cmd-input');

  const draw = () => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    visible = allItems.filter((it) => !terms.length || terms.every((w) => it.search.toLowerCase().includes(w))).slice(0, 28);
    if (activeIdx >= visible.length) activeIdx = Math.max(0, visible.length - 1);

    if (!visible.length) {
      listEl.innerHTML = `<div class="cmd-empty faint">${t('No matching destinations.', 'لا توجد نتائج مطابقة.')}</div>`;
      return;
    }

    let lastGroup = '';
    const html = [];
    visible.forEach((it, idx) => {
      if (it.group !== lastGroup) {
        lastGroup = it.group;
        html.push(`<div class="cmd-group eyebrow">${esc(it.group)}</div>`);
      }
      html.push(`
        <button type="button" role="option" class="cmd-item ${idx === activeIdx ? 'on' : ''}" id="cmd-item-${idx}" data-idx="${idx}" aria-selected="${idx === activeIdx}">
          <span class="cmd-ic">${icon(it.icon)}</span>
          <span class="cmd-copy"><strong dir="auto">${esc(it.title)}</strong><small dir="auto">${esc(it.sub)}</small></span>
          ${icon('arrow', 'cmd-go flip-rtl')}
        </button>`);
    });
    listEl.innerHTML = html.join('');
    listEl.querySelector('.cmd-item.on')?.scrollIntoView({ block: 'nearest' });
  };

  const runItem = (idx) => {
    const item = visible[idx];
    if (!item) return;
    dlg.close();
    item.run();
  };

  const ac = new AbortController();
  const { signal } = ac;

  inputEl.addEventListener('input', (e) => {
    query = e.target.value.trim();
    activeIdx = 0;
    draw();
  }, { signal });

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (visible.length) { activeIdx = (activeIdx + 1) % visible.length; draw(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (visible.length) { activeIdx = (activeIdx - 1 + visible.length) % visible.length; draw(); }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runItem(activeIdx);
    }
  }, { signal });

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-idx]');
    if (btn) runItem(Number(btn.dataset.idx));
  }, { signal });

  dlg.querySelector('#cmd-close').addEventListener('click', () => dlg.close(), { signal });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }, { signal });
  dlg.addEventListener('close', () => ac.abort(), { once: true });

  draw();
  dlg.showModal();
  setTimeout(() => inputEl.focus(), 20);
  return dlg;
}
