// Shared view pieces: new-song dialog, labels, finding renderers.
import { createSong, getState, patchSong } from '../store.js';
import { t, L } from '../i18n.js';
import { esc, icon, openModal, levelIcon, scoreTone, toast } from '../ui.js';
import { analyzeStyle, applyStyleFix } from '../engine/styleLint.js';
import { analyzeLyrics } from '../engine/lyricsLint.js';
import { lintSettings } from '../engine/advisor.js';
import {
  DEFAULT_PALETTE, GENRE_GROUPS, GENRE_PRESETS,
  GUITAR_KINDS, GUITAR_STYLES, STRING_SECTIONS, STRING_STYLES,
} from '../engine/palettes.js';
import {
  QUICK_STUDIO_CORES, ADAPTIVE_SPECTRAL_CLAUSES, buildQuickCoreSongInit,
} from '../engine/taxonomy.js';

export const LANGS = [
  { id: 'ar-eg', en: 'Egyptian Arabic', ar: 'مصري' },
  { id: 'ar-kw', en: 'Kuwaiti Arabic', ar: 'كويتي' },
  { id: 'ar-kh', en: 'Khaleeji Arabic', ar: 'خليجي' },
  { id: 'ar', en: 'Arabic', ar: 'عربي' },
];

export const ROUTES = [
  { id: 'general', en: 'General', ar: 'عام', desc: { en: 'Any genre, standard rules.', ar: 'أي نوع بالقواعد القياسية.' } },
  { id: 'firewall', en: 'Arabic vocal · Western groove', ar: 'غناء عربي · توزيع غربي', desc: { en: 'Genre-Slot Firewall: Western genre first, Arabic identity only in the vocal phrase.', ar: 'جدار عزل خانة النوع: النوع الغربي أولاً والهوية العربية في جملة المغني فقط.' } },
  { id: 'regional', en: 'Authentic regional groove', ar: 'إيقاع إقليمي أصيل', desc: { en: 'Maqsoum, Saidi, Sawt, Samri… name the cycle, the instruments and quarter-tones.', ar: 'مقسوم، صعيدي، صوت، سامري… صرّح بالدورة الإيقاعية والآلات وأرباع التون.' } },
];

export const MODES = [
  { id: 'standard', en: 'Standard', ar: 'قياسي' },
  { id: 'ballad', en: 'Ballad', ar: 'بالاد' },
  { id: 'hiphop', en: 'Hip-hop', ar: 'هيب هوب' },
];

export const label = (list, id) => { const x = list.find((i) => i.id === id); return x ? t(x.en, x.ar) : id; };

export const styleLintCtx = (song) => ({
  route: song.route,
  voiceAttached: song.voiceAttached,
  instrumental: song.instrumental,
  karaoke: song.karaoke,
  scenario: song.settings?.scenario || '',
});
export const lyricsLintCtx = (song) => ({ mode: song.mode, instrumental: song.instrumental || song.karaoke, duet: song.duet });

export function songScores(song) {
  const st = analyzeStyle(song.style, song.exclude, styleLintCtx(song));
  const ly = analyzeLyrics(song.lyrics, lyricsLintCtx(song));
  const setFindings = lintSettings(song);
  return { style: song.style ? st.score : null, lyrics: song.lyrics ? ly.score : null, st, ly, setFindings };
}

export function detectPipeline(song, sc = songScores(song)) {
  return {
    prosody: Boolean(song.lyrics && sc.ly.score >= 80),
    tags: Boolean(song.lyrics && !sc.ly.findings.some((f) => f.id.startsWith('tag') || f.id === 'end' || f.id === 'no-tags')),
    style: Boolean(song.style && sc.st.score >= 85),
    route: song.settings.variety === 0 && Boolean(song.settings.model),
    derive: song.versions.length > 0,
  };
}

export function bindStyleFixes(container, song, onApplied) {
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fix]');
    if (!btn) return;
    const prev = { style: song.style, exclude: song.exclude };
    const next = applyStyleFix(prev, btn.dataset.fix);
    patchSong(song.id, next);
    toast(t('Fix applied', 'تم تطبيق الإصلاح'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => { patchSong(song.id, prev); onApplied?.(prev); },
    });
    onApplied?.(next);
  });
}

export function scoreRing(score, small = false, labelText = '') {
  const tip = labelText ? ` title="${esc(labelText)}" aria-label="${esc(labelText)} ${score ?? '–'}"` : '';
  if (score == null) return `<div class="score ${small ? 'score-sm' : ''}" style="--v:0"${tip}><b>–</b>${labelText ? `<small>${esc(labelText)}</small>` : ''}</div>`;
  return `<div class="score ${small ? 'score-sm' : ''} ${scoreTone(score)}" style="--v:${score}"${tip}><b>${score}</b>${labelText ? `<small>${esc(labelText)}</small>` : ''}</div>`;
}

export function renderFindings(findings, { showPass = true, limit = 99 } = {}) {
  const order = { error: 0, warn: 1, info: 2, pass: 3 };
  const list = findings.filter((f) => showPass || f.level !== 'pass').sort((a, b) => order[a.level] - order[b.level]).slice(0, limit);
  if (!list.length) return `<p class="faint">${t('Nothing to report yet.', 'لا ملاحظات بعد.')}</p>`;
  return `<div class="findings">${list.map((f, idx) => `
    <div class="finding lv-${f.level}">
      <span class="lv">${levelIcon(f.level)}</span>
      <span>${esc(L(f.msg))}</span>
      ${f.fix ? `<button class="btn btn-xs" data-fix="${f.fix}" id="finding-fix-${f.id || idx}-${idx}" type="button">${icon('wand')}${t('Fix', 'إصلاح')}</button>` : (f.line != null ? `<span class="line-ref">L${f.line + 1}</span>` : '<span></span>')}
    </div>`).join('')}</div>`;
}

export function counts(findings) {
  return findings.reduce((acc, f) => { acc[f.level] = (acc[f.level] || 0) + 1; return acc; }, {});
}

export function launchQuickCoreSong(coreId, language = 'ar-eg') {
  const core = QUICK_STUDIO_CORES.find((c) => c.id === coreId);
  if (!core) return null;
  const init = buildQuickCoreSongInit(core.id, language, {
    title: L(core.label).split('+')[0].trim(),
  });
  const song = createSong(init);
  toast(t(`Created calibrated song: ${L(core.label)}`, `تم إنشاء أغنية معايرة: ${L(core.label)}`));
  location.hash = `#/song/${song.id}/style`;
  return song;
}

export function openNewSongModal(prefill = {}) {
  const initPal = { ...DEFAULT_PALETTE, ...(prefill.palette || {}) };
  const initCore = prefill.coreId || '';
  const hasLibPrompt = Boolean(prefill.style);
  const genreGroupsHtml = GENRE_GROUPS.filter((g) => g.id !== 'all').map((grp) => {
    const opts = GENRE_PRESETS.filter((p) => p.group === grp.id)
      .map((p) => `<option value="${p.id}" ${initPal.genre === p.id ? 'selected' : ''}>${esc(L(p.name))}</option>`).join('');
    return `<optgroup label="${esc(t(grp.en, grp.ar))}">${opts}</optgroup>`;
  }).join('');

  const body = `
    <div class="field"><label for="ns-title">${t('Working title', 'العنوان المبدئي')}</label>
      <input class="input" id="ns-title" placeholder="${t('e.g. Qarrab', 'مثلاً: قرّب')}" value="${esc(prefill.title || '')}" autocomplete="off" /></div>
    <div class="grid-2">
      <div class="field"><label for="ns-lang">${t('Vocal language', 'لغة الغناء')}</label>
        <select class="select" id="ns-lang">${LANGS.map((l) => `<option value="${l.id}" ${(prefill.language || 'ar-eg') === l.id ? 'selected' : ''}>${t(l.en, l.ar)}</option>`).join('')}</select></div>
      <div class="field"><label for="ns-mode">${t('Lyric profile', 'نمط الكلمات')}</label>
        <select class="select" id="ns-mode">${MODES.map((m) => `<option value="${m.id}" ${(prefill.mode || 'standard') === m.id ? 'selected' : ''}>${t(m.en, m.ar)}</option>`).join('')}</select></div>
    </div>

    <div class="ns-palette">
      <div class="ns-palette-head">
        <span class="label">${icon('bolt')}${t('Studio Blueprint Architect · v2.0 Starter', 'مهندس المخطط الاستوديوي · بداية سريعة v2.0')}</span>
        <small class="faint">${hasLibPrompt ? t('Library prompt attached — or pick a core/blueprint to override', 'أمر مكتبة مرفق — أو اختر نواة لاستبداله') : t('Auto-builds 3 calibrated proposals + Exclude Firewall', 'يبني ٣ مقترحات معايرة + جدار الاستبعادات')}</small>
      </div>
      <div class="grid-2">
        <div class="field">
          <label for="ns-core">${t('Quick Studio Core (v2.0 Calibrated)', 'نواة استوديو سريعة (معايرة v2.0)')}</label>
          <select class="select" id="ns-core">
            <option value="">${t('None / use Genre Blueprint or custom', 'بدون / استخدم قالب نوع أو مخصص')}</option>
            ${QUICK_STUDIO_CORES.map((c) => `<option value="${c.id}" ${initCore === c.id ? 'selected' : ''}>${esc(L(c.label))} (${c.model} · ${ADAPTIVE_SPECTRAL_CLAUSES[c.mixProfile]?.short || 'A'})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="ns-genre">${t('Or Classic Genre Blueprint (16)', 'أو قالب النوع الكلاسيكي (١٦)')}</label>
          <select class="select" id="ns-genre">
            <option value="">${hasLibPrompt ? t('Keep selected library prompt', 'الاحتفاظ بأمر المكتبة المختار') : t('Custom / write from scratch', 'مخصص / كتابة يدوية')}</option>
            ${genreGroupsHtml}
          </select>
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label for="ns-guitar-kind">${t('Guitar kind', 'نوع الجيتار')}</label>
          <select class="select" id="ns-guitar-kind">${GUITAR_KINDS.map((g) => `<option value="${g.id}" ${initPal.guitarKind === g.id ? 'selected' : ''}>${esc(L(g.name))}</option>`).join('')}</select>
        </div>
        <div class="field">
          <label for="ns-guitar-style">${t('Guitar playing style', 'أسلوب عزف الجيتار')}</label>
          <select class="select" id="ns-guitar-style">${GUITAR_STYLES.map((g) => `<option value="${g.id}" ${initPal.guitarStyle === g.id ? 'selected' : ''}>${esc(L(g.name))}</option>`).join('')}</select>
        </div>
      </div>
      <div class="grid-2">
        <div class="field">
          <label for="ns-string-sec">${t('Strings section', 'قسم الوتريات')}</label>
          <select class="select" id="ns-string-sec">${STRING_SECTIONS.map((s) => `<option value="${s.id}" ${initPal.stringSection === s.id ? 'selected' : ''}>${esc(L(s.name))}</option>`).join('')}</select>
        </div>
        <div class="field">
          <label for="ns-string-style">${t('Strings bowing / style', 'أسلوب عزف الوتريات')}</label>
          <select class="select" id="ns-string-style">${STRING_STYLES.map((s) => `<option value="${s.id}" ${initPal.stringStyle === s.id ? 'selected' : ''}>${esc(L(s.name))}</option>`).join('')}</select>
        </div>
      </div>
    </div>

    <div class="field"><span class="label">${t('Cultural route', 'المسار الثقافي')}</span>
      <div class="route-picker" role="radiogroup">
        ${ROUTES.map((r) => `<label class="route-opt"><input type="radio" name="ns-route" id="ns-route-${r.id}" value="${r.id}" ${(prefill.route || 'general') === r.id ? 'checked' : ''} /><span><b>${t(r.en, r.ar)}</b><small>${esc(L(r.desc))}</small></span></label>`).join('')}
      </div></div>
    <div class="toggle-grid">
      ${[['ns-voice', 'voiceAttached', 'Saved Voice attached', 'بصمة Voice مرفقة'], ['ns-duet', 'duet', 'Duet', 'ثنائي'], ['ns-inst', 'instrumental', 'Instrumental', 'موسيقى فقط'], ['ns-kara', 'karaoke', 'Minus-one (-1) bed', 'مسار مرافقة (-1)']]
        .map(([id, key, en, ar]) => `<label class="switch"><input type="checkbox" id="${id}" ${prefill[key] ? 'checked' : ''} /><span class="track"></span>${t(en, ar)}</label>`).join('')}
    </div>`;

  let langTouched = Boolean(prefill.language);
  openModal({
    title: t('New song', 'أغنية جديدة'),
    wide: true,
    body,
    actions: [
      { label: t('Cancel', 'إلغاء') },
      {
        label: `${t('Create song', 'إنشاء الأغنية')}`, kind: 'btn-primary', onClick: (dlg) => {
          const q = (s) => dlg.querySelector(s);
          const pickedCoreId = q('#ns-core').value;
          const langVal = q('#ns-lang').value;
          const flags = {
            voiceAttached: q('#ns-voice').checked,
            duet: q('#ns-duet').checked,
            instrumental: q('#ns-inst').checked,
            karaoke: q('#ns-kara').checked,
          };

          if (pickedCoreId) {
            const core = QUICK_STUDIO_CORES.find((c) => c.id === pickedCoreId);
            const init = buildQuickCoreSongInit(pickedCoreId, langVal, {
              ...flags,
              mode: q('#ns-mode').value,
              title: q('#ns-title').value.trim() || (core ? L(core.label).split('+')[0].trim() : t('Untitled song', 'أغنية بلا عنوان')),
              palette: {
                ...(core?.palette || {}),
                guitarKind: q('#ns-guitar-kind').value,
                guitarStyle: q('#ns-guitar-style').value,
                stringSection: q('#ns-string-sec').value,
                stringStyle: q('#ns-string-style').value,
              },
            });
            const song = createSong(init);
            location.hash = `#/song/${song.id}/style`;
            return;
          }

          const genre = q('#ns-genre').value;
          const preset = GENRE_PRESETS.find((p) => p.id === genre);
          const guitarKind = q('#ns-guitar-kind').value;
          const guitarStyle = q('#ns-guitar-style').value;
          const stringSection = q('#ns-string-sec').value;
          const stringStyle = q('#ns-string-style').value;
          const palette = {
            genre,
            guitarKind,
            guitarStyle,
            guitarWhere: preset?.defaults.guitarWhere || initPal.guitarWhere || 'bed',
            stringSection,
            stringStyle,
            stringWhere: preset?.defaults.stringWhere || (stringSection.startsWith('solo-') ? 'break-solo' : 'chorus-lift'),
          };
          const wantsBlueprint = Boolean(genre || guitarKind !== 'none' || stringSection !== 'none');
          const nextPrefill = genre ? { ...prefill, style: '', exclude: '' } : prefill;
          const song = createSong({
            ...nextPrefill,
            title: q('#ns-title').value.trim() || (preset ? L(preset.name) : t('Untitled song', 'أغنية بلا عنوان')),
            language: langVal,
            mode: q('#ns-mode').value,
            route: dlg.querySelector('input[name="ns-route"]:checked')?.value || 'general',
            ...flags,
            palette,
            applyPalette: wantsBlueprint && !nextPrefill.style,
          });
          location.hash = `#/song/${song.id}/${song.style ? 'style' : 'overview'}`;
        },
      },
    ],
    onMount: (dlg) => {
      const q = (s) => dlg.querySelector(s);
      const syncDisabled = () => {
        q('#ns-guitar-style').disabled = q('#ns-guitar-kind').value === 'none';
        q('#ns-string-style').disabled = q('#ns-string-sec').value === 'none';
      };
      q('#ns-lang').addEventListener('change', () => { langTouched = true; });
      q('#ns-guitar-kind').addEventListener('change', syncDisabled);
      q('#ns-string-sec').addEventListener('change', syncDisabled);
      q('#ns-core').addEventListener('change', (e) => {
        const core = QUICK_STUDIO_CORES.find((c) => c.id === e.target.value);
        if (!core) return;
        q('#ns-genre').value = '';
        const routeRadio = q(`#ns-route-${core.route || 'firewall'}`);
        if (routeRadio) routeRadio.checked = true;
        if (core.palette) {
          q('#ns-guitar-kind').value = core.palette.guitarKind;
          q('#ns-guitar-style').value = core.palette.guitarStyle;
          q('#ns-string-sec').value = core.palette.stringSection;
          q('#ns-string-style').value = core.palette.stringStyle;
        }
        syncDisabled();
      });
      q('#ns-genre').addEventListener('change', (e) => {
        const preset = GENRE_PRESETS.find((p) => p.id === e.target.value);
        if (!preset) return;
        q('#ns-core').value = '';
        const routeRadio = q(`#ns-route-${preset.route}`);
        if (routeRadio) routeRadio.checked = true;
        q('#ns-guitar-kind').value = preset.defaults.guitarKind;
        q('#ns-guitar-style').value = preset.defaults.guitarStyle;
        q('#ns-string-sec').value = preset.defaults.stringSection;
        q('#ns-string-style').value = preset.defaults.stringStyle;
        if (!langTouched) {
          if (preset.id === 'khaleeji-sawt') q('#ns-lang').value = 'ar-kw';
          else if (preset.id === 'khaleeji-samri') q('#ns-lang').value = 'ar-kh';
          else if (preset.group === 'arabic') q('#ns-lang').value = 'ar-eg';
          else q('#ns-lang').value = 'ar';
        }
        if (preset.id === 'hiphop-boombap') q('#ns-mode').value = 'hiphop';
        else if (/ballad/.test(preset.identity)) q('#ns-mode').value = 'ballad';
        syncDisabled();
      });
      syncDisabled();
      setTimeout(() => q('#ns-title')?.focus(), 50);
    },
  });
}

export function nextStepFor(song) {
  if (!song.style) return t('Write the Style Box brief', 'اكتب موجز صندوق الأسلوب');
  if (!song.lyrics && !song.instrumental) return t('Add lyrics with compound tags', 'أضف الكلمات بالوسوم المركبة');
  if (!song.versions.length) return t('Run the first generation and log the take', 'نفّذ أول توليد وسجّل النسخة');
  const keep = song.versions.find((v) => v.verdict === 'keep');
  if (!keep) return t('Diagnose takes with the playbook', 'شخّص النسخ بدليل الإصلاح');
  return t('Export via Studio 2.0 and master', 'صدّر عبر Studio 2.0 وماستر');
}

export const getActiveSongs = () => [...getState().songs].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

export function ensureAiConfigured(aiReadyFn) {
  if (aiReadyFn()) return true;
  openModal({
    title: t('Connect the AI copilot', 'اربط المساعد الذكي'),
    body: `<p class="muted">${t('The copilot uses your own Gemini API key, stored in this browser. Add it in Settings to draft Style Boxes and lyrics with AI. Every rule check works without it.', 'يستخدم المساعد مفتاح Gemini API الخاص بك داخل هذا المتصفح. أضفه من الإعدادات لكتابة صناديق الأسلوب والكلمات بالذكاء الاصطناعي. كل فحوصات القواعد تعمل بدونه.')}</p>`,
    actions: [{ label: t('Later', 'لاحقاً') }, { label: t('Open settings', 'افتح الإعدادات'), kind: 'btn-primary', onClick: () => { location.hash = '#/settings'; } }],
  });
  return false;
}
