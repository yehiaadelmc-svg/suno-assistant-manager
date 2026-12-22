import { patchSong } from '../../store.js';
import { t, L, num } from '../../i18n.js';
import { esc, icon, copyText, toast, openModal, debounce } from '../../ui.js';
import { TAG_TEMPLATES, LIMITS } from '../../engine/knowledge.js';
import {
  analyzeLyrics, stripLineEndCommas, ensureEnd, stripFullTashkeel, collapseArabicStretch,
} from '../../engine/lyricsLint.js';
import { paletteSectionTags } from '../../engine/palettes.js';
import { SONG_STRUCTURES, buildStructureSkeleton } from '../../engine/taxonomy.js';
import { renderFindings, scoreRing, MODES, LANGS, label, lyricsLintCtx, ensureAiConfigured } from '../shared.js';
import { aiReady, writeLyrics } from '../../ai.js';

export function render(root, song, ctx) {
  const rigTags = paletteSectionTags(song.palette);
  const curStruct = song.blueprint?.structure || 'v_pc_c_b';
  const shortTagLabel = (tag) => {
    const parts = tag.replace(/[[\]]/g, '').split('|').map((s) => s.trim());
    return parts.length >= 2 ? `${parts[0]} · ${parts[1].split(',')[0]}` : parts[0];
  };

  root.innerHTML = `
  <div class="style-layout lyrics-layout">
    <div class="stack">
      <section class="card" aria-labelledby="ly-h">
        <div class="card-head">
          <div><h2 id="ly-h">${icon('lyrics')}${t('Lyrics Box', 'صندوق الكلمات')}</h2><p class="card-sub">${t(`Up to ${num(LIMITS.lyricsMax)} characters · one compound English tag per section · zero root-vowel stretching`, `حتى ${num(LIMITS.lyricsMax)} حرف · وسم إنجليزي مركب لكل قسم · بلا مطّ لحروف المد`)}</p></div>
          <div class="row">
            <div class="seg" id="ly-mode">${MODES.map((m) => `<button type="button" data-mode="${m.id}" class="${song.mode === m.id ? 'on' : ''}" id="ly-mode-${m.id}">${t(m.en, m.ar)}</button>`).join('')}</div>
          </div>
        </div>
        <div class="lyrics-toolbar">
          <div class="ly-struct-row">
            <select class="select" id="ly-struct-select" aria-label="${t('Calibrated song structure', 'هيكل الأغنية المعاير')}">
              ${SONG_STRUCTURES.map((st) => `<option value="${st.id}" ${curStruct === st.id ? 'selected' : ''}>${esc(L(st.label))}</option>`).join('')}
            </select>
            <button class="btn btn-sm btn-ghost" id="ly-struct-insert" type="button">${icon('layers')}${t('Insert structure tags', 'إدراج هيكل الوسوم')}</button>
          </div>
          <div class="tag-strip" id="ly-tags" aria-label="${t('Insert a section tag', 'أدرج وسم قسم')}">
            ${rigTags.map((tag, i) => `<button class="chip mono on" type="button" id="ly-ptag-${i}" data-rawtag="${esc(tag)}" title="${esc(tag)}">${icon('bolt')}${esc(shortTagLabel(tag))}</button>`).join('')}
            ${TAG_TEMPLATES.map((tag, i) => `<button class="chip mono" type="button" id="ly-tag-${i}" data-tag="${i}" title="${esc(tag)}">${esc(tag.split('|')[0].replace(/[[\]]/g, '').trim())}</button>`).join('')}
          </div>
          <div class="row">
            <button class="btn btn-xs" data-lfix="commas" id="ly-fix-commas" type="button">${icon('wand')}${t('Strip line-end commas', 'احذف فواصل نهاية السطر')}</button>
            <button class="btn btn-xs" data-lfix="stretch" id="ly-fix-stretch" type="button">${icon('wand')}${t('Fix stretched vowels', 'إصلاح مطّ الحروف')}</button>
            <button class="btn btn-xs" data-lfix="end" id="ly-fix-end" type="button">${icon('wand')}${t('Add [End]', 'أضف [End]')}</button>
            <button class="btn btn-xs" data-lfix="tashkeel" id="ly-fix-tashkeel" type="button">${icon('wand')}${t('Keep only sukun + shadda', 'أبقِ السكون والشدة فقط')}</button>
            <span class="spacer"></span>
            <button class="btn btn-sm btn-ghost" id="ly-ai" type="button">${icon('sparkle')}${t('AI lyricist', 'الشاعر الذكي')}</button>
            <button class="btn btn-sm" id="ly-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
          </div>
        </div>
        <textarea class="textarea lyrics" id="ly-text" dir="auto" spellcheck="false" placeholder="[Verse 1 | Sparse Felt Piano, Nylon Guitar | Intimate Close Vocal]&#10;…">${esc(song.lyrics)}</textarea>
        <div class="lyrics-stats" id="ly-stats"></div>
      </section>
    </div>
    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="la-h">
        <div class="analysis-top"><div id="ly-score"></div><div><h2 id="la-h">${t('Lyric analysis', 'تحليل الكلمات')}</h2><p class="card-sub">${t('Tags, prosody budget & Arabic phonetics', 'الوسوم وميزانية الوزن والفونولوجيا العربية')}</p></div></div>
        <div class="structure">
          <div class="row-between"><span class="eyebrow">${t('Structure map', 'خريطة الهيكل')}</span><span class="faint small mono">75%</span></div>
          <div class="structure-bar" id="ly-structure"></div>
        </div>
        <div id="ly-findings"></div>
      </section>
    </aside>
  </div>`;

  const ta = root.querySelector('#ly-text');

  const analyze = () => {
    const res = analyzeLyrics(ta.value, lyricsLintCtx(song));
    root.querySelector('#ly-score').innerHTML = scoreRing(ta.value.trim() ? res.score : null, false, t('score', 'النتيجة'));
    const m = res.metrics;
    const [wMin, wMax] = song.mode === 'hiphop' ? [LIMITS.hiphopMin, LIMITS.hiphopMax] : [LIMITS.wordsMin, LIMITS.wordsMax];
    const wTone = m.words >= wMin && m.words <= wMax ? 'green' : 'yellow';
    root.querySelector('#ly-stats').innerHTML = `
      <span><b class="${wTone}">${num(m.words)}</b> ${t('words', 'كلمة')} <small class="faint">(${num(wMin)}–${num(wMax)})</small></span>
      <span><b class="${m.chars > LIMITS.lyricsMax ? 'red' : ''}">${num(m.chars)}</b>/${num(LIMITS.lyricsMax)} ${t('chars', 'حرف')}</span>
      <span><b>${num(m.lines)}</b> ${t('sung lines', 'سطر مغنى')}</span>
      <span><b>${num(m.sections)}</b> ${t('sections', 'أقسام')}</span>`;
    const bar = root.querySelector('#ly-structure');
    bar.innerHTML = res.timeline.length
      ? res.timeline.map((s) => `<span class="seg-part ${s.isBreak ? 'is-break' : ''} kind-${(s.name.match(/chorus|verse|bridge|intro|outro|pre/i)?.[0] || 'x').toLowerCase()}" style="flex:${Math.max(0.6, s.widthPct * 100)}" title="${esc(s.tag || s.name)} · ${s.lines} ${t('lines', 'أسطر')}"><i>${esc(s.name)}</i></span>`).join('') + '<span class="mark-75" aria-hidden="true"></span>'
      : `<span class="faint small">${t('Sections appear here as you tag them.', 'تظهر الأقسام هنا عند وسمها.')}</span>`;
    root.querySelector('#ly-findings').innerHTML = renderFindings(res.findings);
    ctx.refreshBadges();
  };

  const save = debounce(() => patchSong(song.id, { lyrics: ta.value }), 150);
  ta.addEventListener('input', () => { analyze(); save(); });

  const setText = (v, extra = {}) => { ta.value = v; patchSong(song.id, { lyrics: v, ...extra }); analyze(); };

  root.querySelector('#ly-struct-insert').addEventListener('click', () => {
    const structId = root.querySelector('#ly-struct-select').value;
    const prev = ta.value;
    const skel = buildStructureSkeleton(structId, song.palette, { instrumental: song.instrumental || song.karaoke });
    const next = prev.trim() ? `${prev.trim()}\n\n${skel}` : skel;
    setText(next, { blueprint: { ...(song.blueprint || {}), structure: structId } });
    toast(t('Calibrated structure skeleton inserted', 'تم إدراج هيكل الوسوم المعاير'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => setText(prev),
    });
  });

  root.querySelector('#ly-mode').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mode]');
    if (!b) return;
    patchSong(song.id, { mode: b.dataset.mode });
    root.querySelectorAll('#ly-mode button').forEach((x) => x.classList.toggle('on', x === b));
    analyze();
  });

  root.querySelector('#ly-tags').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tag], [data-rawtag]');
    if (!b) return;
    const tag = b.dataset.rawtag || TAG_TEMPLATES[Number(b.dataset.tag)];
    const start = ta.selectionStart ?? ta.value.length;
    const before = ta.value.slice(0, start);
    const after = ta.value.slice(start);
    const pre = before && !before.endsWith('\n\n') ? (before.endsWith('\n') ? '\n' : '\n\n') : '';
    const insert = `${pre}${tag}\n`;
    ta.value = before + insert + after;
    const pos = (before + insert).length;
    ta.focus();
    ta.setSelectionRange(pos, pos);
    patchSong(song.id, { lyrics: ta.value });
    analyze();
  });

  root.addEventListener('click', (e) => {
    const f = e.target.closest('[data-lfix]');
    if (!f) return;
    const prev = ta.value;
    if (f.dataset.lfix === 'commas') setText(stripLineEndCommas(ta.value));
    if (f.dataset.lfix === 'stretch') setText(collapseArabicStretch(ta.value));
    if (f.dataset.lfix === 'end') setText(ensureEnd(ta.value));
    if (f.dataset.lfix === 'tashkeel') setText(stripFullTashkeel(ta.value));
    toast(t('Fix applied', 'تم تطبيق الإصلاح'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => setText(prev),
    });
  });

  root.querySelector('#ly-copy').addEventListener('click', (e) => copyText(ta.value, t('Lyrics', 'الكلمات'), e.currentTarget));
  root.querySelector('#ly-ai').addEventListener('click', () => openAiLyricist(song, ta.value, (next) => {
    const prev = ta.value;
    setText(next);
    toast(t('Lyrics updated', 'تم تحديث الكلمات'), 'ok', { label: t('Undo', 'تراجع'), onClick: () => setText(prev) });
  }));
  analyze();
}

function openAiLyricist(song, existing, onApply) {
  if (!ensureAiConfigured(aiReady)) return;
  let output = '';
  let reqCtrl = null;
  const dlg = openModal({
    title: t('AI lyricist', 'الشاعر الذكي'),
    wide: true,
    body: `
      <div class="seg" id="ai-ly-mode"><button type="button" class="on" data-m="write" id="ai-ly-write">${t('Write new', 'كتابة جديدة')}</button><button type="button" data-m="polish" id="ai-ly-polish" ${existing.trim() ? '' : 'disabled'}>${t('Polish current lyrics', 'تنقيح الكلمات الحالية')}</button></div>
      <div id="ai-ly-write-fields" class="stack">
        <div class="field"><label for="ai-ly-brief">${t('Story / human scene', 'القصة / المشهد الإنساني')}</label>
          <textarea class="textarea" id="ai-ly-brief" rows="3" dir="auto" placeholder="${t('A concrete moment, not a cliché — e.g. he still saves the first good news of the day to tell her, then remembers they broke up.', 'لحظة ملموسة لا كليشيه — مثلاً: لسه بيحوش أول خبر حلو في اليوم عشان يحكيهولها، وبعدين يفتكر إنهم سابوا بعض.')}">${esc(song.notes || '')}</textarea></div>
        <div class="grid-2">
          <div class="field"><label for="ai-ly-dialect">${t('Dialect', 'اللهجة')}</label><input class="input" id="ai-ly-dialect" value="${esc(label(LANGS, song.language))}" dir="auto" /></div>
          <div class="field"><label for="ai-ly-structure">${t('Structure', 'الهيكل')}</label><input class="input" id="ai-ly-structure" value="Intro, Verse 1, Pre-Chorus, Chorus, Verse 2, Chorus, Instrumental Break, Bridge, Final Chorus, Outro" dir="ltr" /></div>
        </div>
      </div>
      <div id="ai-ly-out"></div>`,
    actions: [
      { label: t('Close', 'إغلاق') },
      { label: t('Generate', 'توليد'), kind: 'btn-ghost', onClick: async (d) => {
        const mode = d.querySelector('#ai-ly-mode .on').dataset.m;
        const out = d.querySelector('#ai-ly-out');
        reqCtrl?.abort();
        reqCtrl = new AbortController();
        out.innerHTML = `<div class="row ai-wait"><span class="spinner"></span><span class="muted">${t('Writing…', 'جارٍ الكتابة…')}</span></div>`;
        try {
          output = await writeLyrics(mode === 'polish' ? { existing, signal: reqCtrl.signal } : { brief: d.querySelector('#ai-ly-brief').value, dialect: d.querySelector('#ai-ly-dialect').value, structure: d.querySelector('#ai-ly-structure').value, signal: reqCtrl.signal });
          output = collapseArabicStretch(output.trim().replace(/^```\w*\s*|```$/g, ''));
          const res = analyzeLyrics(output, lyricsLintCtx(song));
          out.innerHTML = `<div class="copy-block"><div class="copy-head"><span class="eyebrow">${num(res.metrics.words)} ${t('words', 'كلمة')} · ${t('score', 'النتيجة')} ${num(res.score)}</span></div><pre class="rtl-text" dir="auto">${esc(output)}</pre></div>`;
          d.querySelector('#modal-action-2')?.removeAttribute('disabled');
        } catch (err) {
          if (err.name === 'AbortError') return true;
          out.innerHTML = `<div class="finding lv-error"><span class="lv">${icon('x')}</span><span>${esc(err.message)}</span><span></span></div>`;
        }
        return true;
      } },
      { label: t('Replace lyrics', 'استبدل الكلمات'), kind: 'btn-primary', onClick: () => { if (output) onApply(output); else return true; } },
    ],
    onMount: (d) => {
      d.querySelector('#modal-action-2')?.setAttribute('disabled', '');
      d.querySelector('#ai-ly-mode').addEventListener('click', (e) => {
        const b = e.target.closest('[data-m]');
        if (!b || b.disabled) return;
        d.querySelectorAll('#ai-ly-mode button').forEach((x) => x.classList.toggle('on', x === b));
        d.querySelector('#ai-ly-write-fields').style.display = b.dataset.m === 'write' ? '' : 'none';
      });
    },
  });
  dlg.addEventListener('close', () => reqCtrl?.abort(), { once: true });
}
