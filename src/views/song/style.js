import { patchSong } from '../../store.js';
import { t, L, num } from '../../i18n.js';
import { esc, icon, copyText, toast, openModal, debounce } from '../../ui.js';
import { SLOTS, LIMITS, FIREWALL_EXCLUDES, KARAOKE_EXCLUDES, KARAOKE_PHRASE } from '../../engine/knowledge.js';
import { analyzeStyle, moveNegations, appendSpectral, mergeExclude, cleanExclude, composeSlots, splitExclude } from '../../engine/styleLint.js';
import { renderFindings, scoreRing } from '../shared.js';
import { openLibraryPicker } from '../libraryPicker.js';
import { aiReady, draftStyle } from '../../ai.js';

const COMMON_EXCLUDES = ['autotune', 'harsh distortion', 'muddy low-mids', 'EDM drop', 'trap hi-hats', 'lo-fi hiss', 'harsh clipping', 'mumble', 'spoken word'];

export function render(root, song, ctx) {
  const ctxOf = () => ({ route: song.route, voiceAttached: song.voiceAttached, instrumental: song.instrumental, karaoke: song.karaoke });

  root.innerHTML = `
  <div class="style-layout">
    <div class="stack">
      <section class="card" aria-labelledby="st-h">
        <div class="card-head">
          <div><h2 id="st-h">${icon('sliders')}${t('Style of Music', 'صندوق الأسلوب')}</h2><p class="card-sub">${t('Custom Mode · 385–650 characters · weight decays left to right', 'Custom Mode · ٣٨٥–٦٥٠ حرفاً · الوزن يتناقص من اليسار لليمين')}</p></div>
          <div class="row">
            <button class="btn btn-sm btn-ghost" id="st-library" type="button">${icon('library')}${t('Library', 'المكتبة')}</button>
            <button class="btn btn-sm btn-ghost" id="st-ai" type="button">${icon('sparkle')}${t('AI draft', 'مسودة بالذكاء')}</button>
            <button class="btn btn-sm" id="st-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
          </div>
        </div>
        <textarea class="textarea code" id="st-style" rows="7" spellcheck="false" dir="ltr" placeholder="Late-night neo-soul studio ballad; laid-back behind-the-beat rimshot and kick locked with gliding fingerstyle bass; breathy male baritone-tenor…">${esc(song.style)}</textarea>
        <div class="meter-wrap">
          <div class="meter" id="st-meter" aria-hidden="true">
            <span class="zone" style="inset-inline-start:${(LIMITS.styleMin / LIMITS.styleMax) * 100}%; width:${((LIMITS.styleIdeal - LIMITS.styleMin) / LIMITS.styleMax) * 100}%"></span>
            <span class="fill" id="st-fill"></span>
            <span class="tick" style="inset-inline-start:12%"></span>
          </div>
          <div class="meter-labels"><span>0</span><span>120</span><span>385</span><span>650</span><span>1000</span></div>
        </div>
        <div class="front-window" id="st-front" dir="ltr"></div>
        <div class="row quick-fixes">
          <button class="btn btn-xs" data-fix="append-spectral" id="st-fix-spectral" type="button">${icon('wand')}${t('Append v6 spectral clause', 'أضف جملة التعويض الطيفي')}</button>
          <button class="btn btn-xs" data-fix="move-negations" id="st-fix-neg" type="button">${icon('wand')}${t('Move negations to Exclude', 'انقل النفي إلى الاستبعاد')}</button>
          ${song.karaoke ? `<button class="btn btn-xs" data-fix="karaoke-phrase" id="st-fix-kara" type="button">${icon('wand')}${t('Insert -1 accompaniment wording', 'أدرج صياغة المرافقة -1')}</button>` : ''}
        </div>
      </section>

      <section class="card" aria-labelledby="ex-h">
        <div class="card-head">
          <div><h2 id="ex-h">${icon('shield')}${t('Exclude Styles', 'الاستبعادات Exclude Styles')}</h2><p class="card-sub">${t('Bare nouns, no “no”. 2–4 decisive items.', 'أسماء مجردة بلا no. من ٢ إلى ٤ عناصر حاسمة.')}</p></div>
          <button class="btn btn-sm" id="ex-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
        </div>
        <textarea class="textarea code" id="st-exclude" rows="2" spellcheck="false" dir="ltr" placeholder="autotune, harsh distortion">${esc(song.exclude)}</textarea>
        <div class="stack-sm ex-suggest">
          ${song.route === 'firewall' ? `<div class="row"><span class="eyebrow">${t('Firewall', 'جدار العزل')}</span><button class="chip" id="ex-add-firewall" data-addex="${FIREWALL_EXCLUDES.join(', ')}" type="button">${icon('plus')}${FIREWALL_EXCLUDES.join(', ')}</button></div>` : ''}
          ${song.karaoke ? `<div class="row"><span class="eyebrow">-1</span><button class="chip" id="ex-add-karaoke" data-addex="${KARAOKE_EXCLUDES.join(', ')}" type="button">${icon('plus')}${KARAOKE_EXCLUDES.join(', ')}</button></div>` : ''}
          <div class="chips" id="ex-chips">${COMMON_EXCLUDES.map((x, i) => `<button class="chip" id="ex-chip-${i}" data-addex="${x}" type="button">${icon('plus')}${x}</button>`).join('')}</div>
        </div>
      </section>

      <details class="card composer" id="composer" ${song.style ? '' : 'open'}>
        <summary class="card-head composer-summary" id="composer-toggle">
          <div><h2>${icon('layers')}${t('6-slot composer', 'مترجم الخانات الست')}</h2><p class="card-sub">${t('Build the brief slot by slot, then apply it to the Style Box.', 'ابنِ الموجز خانة بخانة ثم طبّقه على صندوق الأسلوب.')}</p></div>
          <span class="chev">${icon('arrow')}</span>
        </summary>
        <div class="slots">
          ${SLOTS.map((s) => `
          <div class="slot" data-slot="${s.id}">
            <div class="slot-head"><span class="slot-n">${num(s.n)}</span><div><strong>${esc(L(s.title))}</strong><p class="faint small">${esc(L(s.hint))}</p></div></div>
            ${s.id === 'vocal' && song.voiceAttached ? `<p class="slot-warn small">${icon('alert')}${t('Voice attached — skip gender and register here.', 'بصمة مرفقة — تجاهل الجنس والطبقة هنا.')}</p>` : ''}
            <textarea class="textarea code slot-input" rows="2" dir="ltr" id="slot-${s.id}" data-slot-input="${s.id}" placeholder="${esc(s.placeholder)}">${esc(song.slots?.[s.id] || '')}</textarea>
            <div class="chips">${s.chips.map((c, ci) => `<button class="chip" type="button" id="slot-chip-${s.id}-${ci}" data-chip="${s.id}" data-val="${esc(c)}">${icon('plus')}${esc(c.length > 60 ? c.slice(0, 58) + '…' : c)}</button>`).join('')}</div>
          </div>`).join('')}
        </div>
        <div class="composer-foot">
          <label class="switch"><input type="checkbox" id="slot-vfirst" ${song.vocalsFirst ? 'checked' : ''} /><span class="track"></span>${t('Vocals-first override (dense arrangements)', 'قاعدة الصوت أولاً (للتوزيعات الكثيفة)')}</label>
          <div class="copy-block"><div class="copy-head"><span class="eyebrow">${t('Preview', 'معاينة')} · <span id="slot-count">0</span> ${t('chars', 'حرف')}</span>
            <button class="btn btn-sm btn-primary" id="slot-apply" type="button">${icon('check')}${t('Apply to Style Box', 'طبّق على صندوق الأسلوب')}</button></div>
            <pre id="slot-preview"></pre></div>
        </div>
      </details>
    </div>

    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="an-h">
        <div class="analysis-top">
          <div id="st-score"></div>
          <div><h2 id="an-h">${t('Style analysis', 'تحليل الأسلوب')}</h2><p class="card-sub">${t('Live checks against the v6 algorithm', 'فحص لحظي وفق خوارزمية v6')}</p></div>
        </div>
        <dl class="metrics" id="st-metrics"></dl>
        <div id="st-findings"></div>
      </section>
    </aside>
  </div>`;

  const styleEl = root.querySelector('#st-style');
  const exEl = root.querySelector('#st-exclude');

  const analyze = () => {
    const res = analyzeStyle(styleEl.value, exEl.value, ctxOf());
    const chars = styleEl.value.trim().length;
    const fill = root.querySelector('#st-fill');
    fill.style.width = `${Math.min(100, (chars / LIMITS.styleMax) * 100)}%`;
    fill.className = `fill ${chars >= LIMITS.styleMin && chars <= LIMITS.styleIdeal ? 'ok' : chars > LIMITS.styleIdeal ? 'over' : ''}`;
    const v = styleEl.value.trim();
    root.querySelector('#st-front').innerHTML = v ? `<mark title="${t('First 120 characters — highest attention weight', 'أول ١٢٠ حرفاً — أعلى وزن انتباه')}">${esc(v.slice(0, 120))}</mark>${esc(v.slice(120, 260))}${v.length > 260 ? '…' : ''}` : `<span class="faint">${t('The first 120 characters will be highlighted here — keep genre and voice inside.', 'ستظهر أول ١٢٠ حرفاً مظللة هنا — أبقِ النوع والصوت داخلها.')}</span>`;
    root.querySelector('#st-score').innerHTML = scoreRing(v ? res.score : null, false, t('score', 'النتيجة'));
    const m = res.metrics;
    root.querySelector('#st-metrics').innerHTML = `
      <div><dt>${t('Characters', 'الأحرف')}</dt><dd>${num(m.chars)}</dd></div>
      <div><dt>${t('Sentences', 'الجمل')}</dt><dd>${num(m.sentences || 0)}</dd></div>
      <div><dt>${t('Players', 'الآلات')}</dt><dd>${num(m.instruments || 0)}</dd></div>
      <div><dt>BPM</dt><dd>${m.hasBpm ? t('set', 'محدد') : '—'}</dd></div>`;
    root.querySelector('#st-findings').innerHTML = renderFindings(res.findings);
    ctx.refreshBadges();
  };

  const save = debounce(() => patchSong(song.id, { style: styleEl.value, exclude: exEl.value }), 120);
  styleEl.addEventListener('input', () => { analyze(); save(); });
  exEl.addEventListener('input', () => { analyze(); save(); });

  const setValues = (style, exclude) => {
    if (style != null) styleEl.value = style;
    if (exclude != null) exEl.value = exclude;
    patchSong(song.id, { style: styleEl.value, exclude: exEl.value });
    analyze();
  };

  const runFix = (fix) => {
    if (fix === 'append-spectral') setValues(appendSpectral(styleEl.value), null);
    if (fix === 'move-negations') { const r = moveNegations(styleEl.value, exEl.value); setValues(r.style, r.exclude); }
    if (fix === 'add-firewall') setValues(null, mergeExclude(exEl.value, FIREWALL_EXCLUDES));
    if (fix === 'add-karaoke') setValues(null, mergeExclude(exEl.value, KARAOKE_EXCLUDES));
    if (fix === 'clean-exclude') setValues(null, cleanExclude(exEl.value));
    if (fix === 'karaoke-phrase') {
      const s = styleEl.value.replace(/\binstrumental( version| track)?\b/gi, '').replace(/\s{2,}/g, ' ').trim();
      setValues(s.includes('minus-one backing bed') ? s : `${KARAOKE_PHRASE}; ${s}`.replace(/;\s*$/, ''), null);
    }
    toast(t('Fix applied', 'تم تطبيق الإصلاح'));
  };

  root.addEventListener('click', (e) => {
    const fix = e.target.closest('[data-fix]');
    if (fix) { runFix(fix.dataset.fix); return; }
    const add = e.target.closest('[data-addex]');
    if (add) { setValues(null, mergeExclude(exEl.value, splitExclude(add.dataset.addex))); return; }
    const chip = e.target.closest('[data-chip]');
    if (chip) {
      const input = root.querySelector(`#slot-${chip.dataset.chip}`);
      const cur = input.value.trim().replace(/[,;.\s]+$/, '');
      input.value = cur ? `${cur}, ${chip.dataset.val}` : chip.dataset.val;
      input.dispatchEvent(new Event('input'));
    }
  });

  // Composer
  const slotVals = () => Object.fromEntries(SLOTS.map((s) => [s.id, root.querySelector(`#slot-${s.id}`).value]));
  const vfirst = root.querySelector('#slot-vfirst');
  const drawPreview = () => {
    const out = composeSlots(slotVals(), vfirst.checked);
    root.querySelector('#slot-preview').textContent = out || t('Fill the slots to compose a brief…', 'املأ الخانات لتركيب الموجز…');
    root.querySelector('#slot-count').textContent = num(out.length);
  };
  const saveSlots = debounce(() => patchSong(song.id, { slots: slotVals(), vocalsFirst: vfirst.checked }), 150);
  root.querySelectorAll('[data-slot-input]').forEach((el) => el.addEventListener('input', () => { drawPreview(); saveSlots(); }));
  vfirst.addEventListener('change', () => { drawPreview(); saveSlots(); });
  root.querySelector('#slot-apply').addEventListener('click', () => {
    const out = composeSlots(slotVals(), vfirst.checked);
    if (!out) { toast(t('Fill at least one slot first', 'املأ خانة واحدة على الأقل'), 'err'); return; }
    setValues(out, null);
    styleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast(t('Style Box updated from slots', 'تم تحديث صندوق الأسلوب من الخانات'));
  });

  root.querySelector('#st-copy').addEventListener('click', () => copyText(styleEl.value, 'Style Box'));
  root.querySelector('#ex-copy').addEventListener('click', () => copyText(exEl.value, 'Exclude Styles'));
  root.querySelector('#st-library').addEventListener('click', () => openLibraryPicker((p, cat, route) => {
    setValues(p.text, mergeExclude(exEl.value, splitExclude(cat.exclude)));
    patchSong(song.id, { sourcePromptId: p.id, ...(song.route === 'general' && route !== 'general' ? { route } : {}) });
    toast(t('Prompt loaded — tune it to your song', 'تم تحميل الأمر — عدّله ليناسب أغنيتك'));
  }));
  root.querySelector('#st-ai').addEventListener('click', () => openAiDraft(song, (res) => {
    setValues(res.style, mergeExclude(exEl.value, splitExclude(res.exclude)));
    if (res.slots) {
      SLOTS.forEach((s) => { const el = root.querySelector(`#slot-${s.id}`); if (el && res.slots[s.id]) el.value = res.slots[s.id]; });
      drawPreview(); saveSlots();
    }
  }));

  analyze();
  drawPreview();
}

function openAiDraft(song, onApply) {
  if (!aiReady()) {
    openModal({
      title: t('Connect the AI copilot', 'اربط المساعد الذكي'),
      body: `<p class="muted">${t('The copilot uses your own Gemini API key, stored only in this browser. Add it in Settings to draft Style Boxes and lyrics with AI. Every rule check works without it.', 'يستخدم المساعد مفتاح Gemini API الخاص بك ويُحفظ في هذا المتصفح فقط. أضفه من الإعدادات لكتابة صناديق الأسلوب والكلمات بالذكاء الاصطناعي. كل فحوصات القواعد تعمل بدونه.')}</p>`,
      actions: [{ label: t('Later', 'لاحقاً') }, { label: t('Open settings', 'افتح الإعدادات'), kind: 'btn-primary', onClick: () => { location.hash = '#/settings'; } }],
    });
    return;
  }
  let result = null;
  openModal({
    title: t('AI Style Box draft', 'مسودة صندوق الأسلوب بالذكاء'),
    wide: true,
    body: `
      <div class="field"><label for="ai-idea">${t('Describe the song (any language)', 'صِف الأغنية (بأي لغة)')}</label>
        <textarea class="textarea" id="ai-idea" rows="4" dir="auto" placeholder="${t('e.g. A late-night Egyptian love song, warm male voice, jazzy piano and a violin solo in the middle…', 'مثلاً: أغنية حب مصرية ليلية، صوت رجالي دافئ، بيانو جازي وصولو كمان في المنتصف…')}">${esc(song.notes || '')}</textarea></div>
      <div id="ai-out"></div>`,
    actions: [
      { label: t('Close', 'إغلاق') },
      { label: `${t('Generate', 'توليد')}`, kind: 'btn-ghost', onClick: async (dlg) => {
        const out = dlg.querySelector('#ai-out');
        const idea = dlg.querySelector('#ai-idea').value.trim();
        if (!idea) { toast(t('Describe the song first', 'صِف الأغنية أولاً'), 'err'); return true; }
        out.innerHTML = `<div class="row ai-wait"><span class="spinner"></span><span class="muted">${t('Drafting with Gemini…', 'جارٍ الكتابة عبر Gemini…')}</span></div>`;
        try {
          result = await draftStyle({ idea, route: song.route, voiceAttached: song.voiceAttached, instrumental: song.instrumental, karaoke: song.karaoke });
          const res = analyzeStyle(result.style, result.exclude, { route: song.route, voiceAttached: song.voiceAttached, instrumental: song.instrumental, karaoke: song.karaoke });
          out.innerHTML = `
            <div class="copy-block"><div class="copy-head"><span class="eyebrow">Style · ${num(result.style.length)} · ${t('score', 'النتيجة')} ${num(res.score)}</span></div><pre>${esc(result.style)}</pre></div>
            <div class="copy-block"><div class="copy-head"><span class="eyebrow">Exclude Styles</span></div><pre>${esc(result.exclude)}</pre></div>
            ${result.rationale ? `<p class="muted small">${esc(result.rationale)}</p>` : ''}`;
          dlg.querySelector('#modal-action-2')?.removeAttribute('disabled');
        } catch (err) {
          out.innerHTML = `<div class="finding lv-error"><span class="lv">${icon('x')}</span><span>${esc(err.message)}</span><span></span></div>`;
        }
        return true;
      } },
      { label: t('Apply', 'تطبيق'), kind: 'btn-primary', onClick: () => { if (result) { onApply(result); toast(t('AI draft applied', 'تم تطبيق المسودة')); } else return true; } },
    ],
    onMount: (dlg) => dlg.querySelector('#modal-action-2')?.setAttribute('disabled', ''),
  });
}
