import { patchSong } from '../../store.js';
import { t, num } from '../../i18n.js';
import { esc, icon, copyText, download } from '../../ui.js';
import { MODELS, LIMITS, VARIETY_TIERS } from '../../engine/knowledge.js';
import { SETTINGS_MATRIX } from '../../engine/taxonomy.js';
import { songScores, counts, renderFindings, bindStyleFixes, label, LANGS, ROUTES } from '../shared.js';

function settingsLines(song) {
  const s = song.settings;
  const mat = SETTINGS_MATRIX.find((x) => x.id === s.scenario);
  return [
    mat ? `Scenario: ${mat.code} · ${mat.label.en}` : null,
    `Mode: ${mat?.mode || 'Custom'}`,
    `Model: ${MODELS[s.model]?.name || s.model}`,
    `Variety: ${VARIETY_TIERS[Number(s.variety)]?.code || s.variety}`,
    `Max Mode: ${s.maxMode ? 'On' : 'Off'}`,
    `Style Influence: ${s.styleInf ?? '—'}%`,
    `Weirdness: ${s.weirdness ?? '—'}%`,
    s.audioInf != null ? `Audio Influence: ${s.audioInf}%` : null,
    `Duration: ${s.duration || 'Auto'}`,
    `Instrumental: ${song.instrumental ? 'On' : 'Off'}`,
  ].filter(Boolean);
}

export function render(root, song, ctx) {
  let byId = {};
  let sc = null;

  const allText = () => [
    `# ${song.title || 'Untitled'}`,
    '',
    '## Style of Music', song.style || '—', '',
    '## Exclude Styles', song.exclude || '—', '',
    ...(song.instrumental ? [] : ['## Lyrics', song.lyrics || '—', '']),
    '## Settings', ...settingsLines(song), '',
    `— Suno Assistant Manager · ${new Date().toISOString().slice(0, 10)}`,
  ].join('\n');

  const draw = () => {
    sc = songScores(song);
    const sC = counts(sc.st.findings);
    const lC = counts(sc.ly.findings);
    const setC = counts(sc.setFindings);
    const errors = (sC.error || 0) + (song.instrumental ? 0 : lC.error || 0) + (setC.error || 0);
    const warns = (sC.warn || 0) + (song.instrumental ? 0 : lC.warn || 0) + (setC.warn || 0);
    const lines = settingsLines(song);
    const blocks = [
      { id: 'title', en: 'Song Title', ar: 'عنوان الأغنية', text: song.title || '', rtl: true },
      { id: 'style', en: 'Style of Music', ar: 'صندوق الأسلوب', text: song.style, meta: `${num(song.style.length)} / ${num(LIMITS.styleMax)}` },
      { id: 'exclude', en: 'Exclude Styles', ar: 'الاستبعادات', text: song.exclude },
      ...(song.instrumental ? [] : [{ id: 'lyrics', en: 'Lyrics', ar: 'الكلمات', text: song.lyrics, rtl: true, meta: `${num(song.lyrics.length)} / ${num(LIMITS.lyricsMax)}` }]),
    ];
    byId = Object.fromEntries(blocks.map((b) => [b.id, b]));
    const issueList = [...sc.st.findings, ...(song.instrumental ? [] : sc.ly.findings), ...sc.setFindings].filter((f) => f.level === 'error' || f.level === 'warn');

    root.innerHTML = `
    <div class="pack-layout">
      <section class="card preflight ${errors ? 'has-errors' : warns ? 'has-warns' : 'is-clear'}" aria-labelledby="pf-h">
        <div class="preflight-main">
          <span class="pf-icon">${icon(errors ? 'alert' : 'check')}</span>
          <div><h2 id="pf-h">${errors ? t(`${errors} blocking issue${errors > 1 ? 's' : ''} before you press Create`, `${num(errors)} مشكلة حرجة قبل الضغط على Create`) : warns ? t('Ready, with a few warnings', 'جاهزة مع بعض التحذيرات') : t('Cleared for generation', 'جاهزة للتوليد')}</h2>
            <p class="card-sub">${esc(label(LANGS, song.language))} · ${esc(label(ROUTES, song.route))} · ${t('Paste each block into its matching field in Suno Custom Mode.', 'الصق كل كتلة في الحقل المطابق في Custom Mode.')}</p></div>
        </div>
        <div class="row">
          <button class="btn btn-primary" id="pk-copy-all" type="button">${icon('copy')}${t('Copy all', 'نسخ الكل')}</button>
          <button class="btn btn-ghost" id="pk-txt" type="button">${icon('download')}.txt</button>
          <button class="btn btn-ghost" id="pk-json" type="button">${icon('download')}.json</button>
        </div>
        ${errors || warns ? `<details class="pf-details"><summary id="pk-toggle-issues">${t('Show issues', 'اعرض المشكلات')}</summary>${renderFindings(issueList, { showPass: false })}</details>` : ''}
      </section>

      <div class="pack-grid">
        <div class="stack">
          ${blocks.map((b) => `
          <div class="copy-block pack-block">
            <div class="copy-head"><span class="eyebrow">${t(b.en, b.ar)}${b.meta ? ` <span class="faint mono">${b.meta}</span>` : ''}</span>
              <button class="btn btn-xs" data-copy="${b.id}" id="pk-copy-${b.id}" type="button" ${b.text ? '' : 'disabled'}>${icon('copy')}${t('Copy', 'نسخ')}</button></div>
            <pre class="${b.rtl ? 'rtl-text' : ''}" dir="${b.rtl ? 'auto' : 'ltr'}">${b.text ? esc(b.text) : `<span class="faint">${t('Empty', 'فارغ')}</span>`}</pre>
          </div>`).join('')}
        </div>
        <aside class="stack">
          <section class="card" aria-labelledby="pk-set-h">
            <div class="card-head"><h3 id="pk-set-h">${icon('sliders')}${t('Settings checklist', 'قائمة الإعدادات')}</h3>
              <a class="btn btn-xs btn-ghost" href="#/song/${esc(song.id)}/settings" id="pk-edit-settings">${icon('edit')}${t('Edit', 'تعديل')}</a></div>
            <ul class="checklist" id="pk-checklist">
              ${lines.map((l, i) => `<li><label class="pipe-check"><input type="checkbox" id="pk-chk-${i}" /><span class="pipe-box">${icon('check')}</span></label><span class="mono">${esc(l)}</span></li>`).join('')}
            </ul>
          </section>
          <section class="card" aria-labelledby="pk-ritual-h">
            <div class="card-head"><h3 id="pk-ritual-h">${icon('play')}${t('Press ritual', 'طقس الضغط')}</h3></div>
            <ol class="ritual">
              <li>${t('Use Custom Mode in Chrome; paste Title, Style, Exclude and Lyrics.', 'استخدم Custom Mode على Chrome والصق العنوان والأسلوب والاستبعادات والكلمات.')}</li>
              <li>${t('Confirm Variety is Off before anything else.', 'تأكد أن Variety مغلق قبل أي شيء.')}</li>
              <li>${t('Prefer the 06:00–11:00 UTC window for finals.', 'فضّل نافذة 06:00–11:00 UTC للنسخ النهائية.')}</li>
              <li>${t('Listen to both versions fully before touching the prompt — then log them in Takes.', 'استمع للنسختين كاملتين قبل تعديل النص — ثم سجّلهما في النسخ.')}</li>
            </ol>
            <div class="row"><a class="btn btn-sm" href="https://suno.com/create" target="_blank" rel="noopener" id="pk-open-suno">${icon('external')}${t('Open Suno Create', 'افتح Suno Create')}</a>
              <a class="btn btn-sm btn-ghost" href="#/song/${esc(song.id)}/takes" id="pk-go-takes">${icon('takes')}${t('Log the take', 'سجّل النسخة')}</a></div>
          </section>
        </aside>
      </div>
    </div>`;

    const fname = (song.title || 'song').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'song';
    root.querySelector('#pk-copy-all').addEventListener('click', () => copyText(allText(), t('Paste pack', 'حزمة اللصق')));
    root.querySelector('#pk-txt').addEventListener('click', () => download(`${fname}.txt`, allText()));
    root.querySelector('#pk-json').addEventListener('click', () => download(`${fname}.json`, JSON.stringify(song, null, 2), 'application/json'));
  };

  root.addEventListener('click', (e) => {
    const c = e.target.closest('[data-copy]');
    if (c) {
      const b = byId[c.dataset.copy];
      if (!b) return;
      copyText(b.text, t(b.en, b.ar));
      if (b.id === 'style') patchSong(song.id, (s) => { s.pipeline = { ...s.pipeline, style: s.pipeline.style || sc.st.score >= 85 }; });
    }
  });
  bindStyleFixes(root, song, () => { draw(); ctx?.refreshBadges?.(); });
  draw();
}
