import { getState, deleteSong, duplicateSong, songProgress } from '../store.js';
import { t, num, relTime } from '../i18n.js';
import { esc, icon, confirmDialog, toast } from '../ui.js';
import { openNewSongModal, getActiveSongs, songScores, scoreRing, label, LANGS, ROUTES, nextStepFor } from './shared.js';
import { SETTINGS_MATRIX, ADAPTIVE_SPECTRAL_CLAUSES } from '../engine/taxonomy.js';

export function render(root) {
  let query = '';
  let filter = 'all';

  root.innerHTML = `
  <section class="view">
    <header class="page-head">
      <div><p class="eyebrow">${t('Projects', 'المشاريع')} · <span dir="ltr">v2.0 Calibrated</span></p><h1>${t('Songs', 'الأغاني')}</h1>
        <p class="lede">${t('Every song keeps its calibrated Style Box, blueprint rig, lyrics, S1–S10 settings, takes and pipeline progress together.', 'كل أغنية تحفظ صندوق الأسلوب المعاير والمخطط والكلمات وإعدادات S1–S10 والنسخ وتقدم الخطوات معاً.')}</p></div>
      <div class="page-actions"><button class="btn btn-primary" id="songs-new" type="button">${icon('plus')}${t('New song', 'أغنية جديدة')}</button></div>
    </header>
    <div class="toolbar">
      <label class="input-icon toolbar-search">${icon('search')}<input class="input" id="songs-search" type="search" placeholder="${t('Search songs…', 'ابحث في الأغاني…')}" autocomplete="off" /></label>
      <div class="seg" id="songs-filter" role="tablist">
        ${[['all', 'All', 'الكل'], ['progress', 'In progress', 'قيد العمل'], ['keep', 'Has a keeper', 'بها نسخة معتمدة'], ['firewall', 'Arabic · Western', 'عربي · غربي']].map(([id, en, ar]) => `<button type="button" data-f="${id}" class="${id === 'all' ? 'on' : ''}" id="songs-filter-${id}">${t(en, ar)}</button>`).join('')}
      </div>
    </div>
    <div id="songs-list" class="song-grid"></div>
  </section>`;

  const list = root.querySelector('#songs-list');

  function draw() {
    const songs = getActiveSongs().filter((s) => {
      if (query && !`${s.title} ${s.style} ${s.lyrics}`.toLowerCase().includes(query)) return false;
      if (filter === 'progress') return !s.versions.some((v) => v.verdict === 'keep');
      if (filter === 'keep') return s.versions.some((v) => v.verdict === 'keep');
      if (filter === 'firewall') return s.route === 'firewall';
      return true;
    });
    if (!songs.length) {
      list.innerHTML = `<div class="empty card">${icon('songs')}<p>${getState().songs.length ? t('No songs match this filter.', 'لا توجد أغانٍ مطابقة.') : t('Your desk is empty. Create your first song.', 'مكتبك فارغ. أنشئ أول أغنية.')}</p></div>`;
      return;
    }
    list.innerHTML = songs.map((s) => {
      const sc = songScores(s);
      const p = songProgress(s);
      const keep = s.versions.filter((v) => v.verdict === 'keep').length;
      const mat = SETTINGS_MATRIX.find((x) => x.id === s.settings?.scenario);
      const prof = ADAPTIVE_SPECTRAL_CLAUSES[s.blueprint?.mixProfile || 'A_WARM_ORGANIC']?.short || 'Profile A';
      const flags = [
        mat ? `${mat.code} · ${s.settings?.model || 'v6'}` : (s.settings?.model || 'v6'),
        prof,
        s.voiceAttached && t('Voice', 'بصمة'),
        s.duet && t('Duet', 'ثنائي'),
        s.karaoke && '-1',
        s.instrumental && !s.karaoke && t('Instrumental', 'موسيقى'),
      ].filter(Boolean);
      return `<article class="song-card card" data-id="${esc(s.id)}">
        <a class="song-card-link" href="#/song/${esc(s.id)}/style" id="song-open-${esc(s.id)}" aria-label="${esc(s.title)}"></a>
        <header class="row-between">
          <div class="song-card-title"><h3 dir="auto">${esc(s.title || t('Untitled', 'بلا عنوان'))}</h3>
            <p class="faint small">${esc(label(LANGS, s.language))} · ${esc(label(ROUTES, s.route))}</p></div>
          <div class="song-card-menu">
            <button class="icon-btn" data-act="dup" title="${t('Duplicate', 'نسخ المشروع')}" id="song-dup-${esc(s.id)}" type="button">${icon('copy')}</button>
            <button class="icon-btn" data-act="del" title="${t('Delete', 'حذف')}" id="song-del-${esc(s.id)}" type="button">${icon('trash')}</button>
          </div>
        </header>
        <p class="song-card-style mono" ${s.style ? 'dir="ltr"' : ''}>${esc(s.style ? s.style.slice(0, 150) + (s.style.length > 150 ? '…' : '') : t('No Style Box yet.', 'لا يوجد صندوق أسلوب بعد.'))}</p>
        <div class="song-card-scores">
          ${scoreRing(sc.style, true, t('style', 'أسلوب'))}
          ${s.instrumental ? '' : scoreRing(sc.lyrics, true, t('lyrics', 'كلمات'))}
          <div class="song-card-meta">
            <span>${icon('takes')}${num(s.versions.length)} ${t('takes', 'نسخ')}${keep ? ` · <b class="green">${num(keep)} ${t('kept', 'معتمدة')}</b>` : ''}</span>
            <span class="faint">${relTime(s.updatedAt)}</span>
          </div>
        </div>
        <footer>
          <div class="row-between small"><span class="next-step">${icon('arrow', 'flip-rtl')}${esc(nextStepFor(s))}</span><span class="faint">${num(p.done)}/10</span></div>
          <div class="progress"><i style="width:${p.pct}%"></i></div>
          ${flags.length ? `<div class="chips">${flags.map((f, idx) => `<span class="badge ${idx === 1 ? 'badge-amber' : ''}" dir="ltr">${esc(f)}</span>`).join('')}</div>` : ''}
        </footer>
      </article>`;
    }).join('');
  }

  draw();
  root.querySelector('#songs-new').addEventListener('click', () => openNewSongModal());
  root.querySelector('#songs-search').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); draw(); });
  root.querySelector('#songs-filter').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-f]');
    if (!b) return;
    filter = b.dataset.f;
    root.querySelectorAll('#songs-filter button').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  });
  list.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    e.preventDefault();
    const id = btn.closest('[data-id]').dataset.id;
    if (btn.dataset.act === 'dup') { duplicateSong(id); toast(t('Song duplicated', 'تم نسخ الأغنية')); draw(); }
    if (btn.dataset.act === 'del') {
      const ok = await confirmDialog(t('Delete this song?', 'حذف هذه الأغنية؟'), t('Its Style Box, lyrics and takes will be removed from this browser.', 'سيُحذف صندوق الأسلوب والكلمات والنسخ من هذا المتصفح.'), t('Delete', 'حذف'));
      if (ok) { deleteSong(id); toast(t('Song deleted', 'تم حذف الأغنية')); draw(); }
    }
  });
}
