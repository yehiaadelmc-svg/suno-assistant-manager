// Shared view pieces: new-song dialog, labels, finding renderers.
import { createSong, getState, patchSong } from '../store.js';
import { t, L } from '../i18n.js';
import { esc, icon, openModal, levelIcon, scoreTone, toast } from '../ui.js';
import { analyzeStyle, applyStyleFix } from '../engine/styleLint.js';
import { analyzeLyrics } from '../engine/lyricsLint.js';
import { lintSettings } from '../engine/advisor.js';

export const LANGS = [
  { id: 'ar-eg', en: 'Egyptian Arabic', ar: 'مصري' },
  { id: 'ar-gulf', en: 'Gulf / Kuwaiti Arabic', ar: 'خليجي / كويتي' },
  { id: 'ar-lev', en: 'Levantine Arabic', ar: 'شامي' },
  { id: 'en', en: 'English', ar: 'إنجليزي' },
  { id: 'other', en: 'Other / bilingual', ar: 'أخرى / ثنائي اللغة' },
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

export const styleLintCtx = (song) => ({ route: song.route, voiceAttached: song.voiceAttached, instrumental: song.instrumental, karaoke: song.karaoke });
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
    const next = applyStyleFix({ style: song.style, exclude: song.exclude }, btn.dataset.fix);
    patchSong(song.id, next);
    toast(t('Fix applied', 'تم تطبيق الإصلاح'));
    onApplied?.(next);
  });
}

export function scoreRing(score, small = false, label = '') {
  const tip = label ? ` title="${esc(label)}" aria-label="${esc(label)} ${score ?? '–'}"` : '';
  if (score == null) return `<div class="score ${small ? 'score-sm' : ''}" style="--v:0"${tip}><b>–</b>${label ? `<small>${esc(label)}</small>` : ''}</div>`;
  return `<div class="score ${small ? 'score-sm' : ''} ${scoreTone(score)}" style="--v:${score}"${tip}><b>${score}</b>${label ? `<small>${esc(label)}</small>` : ''}</div>`;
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

export function openNewSongModal(prefill = {}) {
  const body = `
    <div class="field"><label for="ns-title">${t('Working title', 'العنوان المبدئي')}</label>
      <input class="input" id="ns-title" placeholder="${t('e.g. Qarrab', 'مثلاً: قرّب')}" value="${esc(prefill.title || '')}" autocomplete="off" /></div>
    <div class="grid-2">
      <div class="field"><label for="ns-lang">${t('Vocal language', 'لغة الغناء')}</label>
        <select class="select" id="ns-lang">${LANGS.map((l) => `<option value="${l.id}" ${(prefill.language || 'ar-eg') === l.id ? 'selected' : ''}>${t(l.en, l.ar)}</option>`).join('')}</select></div>
      <div class="field"><label for="ns-mode">${t('Lyric profile', 'نمط الكلمات')}</label>
        <select class="select" id="ns-mode">${MODES.map((m) => `<option value="${m.id}" ${(prefill.mode || 'standard') === m.id ? 'selected' : ''}>${t(m.en, m.ar)}</option>`).join('')}</select></div>
    </div>
    <div class="field"><span class="label">${t('Cultural route', 'المسار الثقافي')}</span>
      <div class="route-picker" role="radiogroup">
        ${ROUTES.map((r) => `<label class="route-opt"><input type="radio" name="ns-route" id="ns-route-${r.id}" value="${r.id}" ${(prefill.route || 'general') === r.id ? 'checked' : ''} /><span><b>${t(r.en, r.ar)}</b><small>${esc(L(r.desc))}</small></span></label>`).join('')}
      </div></div>
    <div class="toggle-grid">
      ${[['ns-voice', 'voiceAttached', 'Saved Voice attached', 'بصمة Voice مرفقة'], ['ns-duet', 'duet', 'Duet', 'ثنائي'], ['ns-inst', 'instrumental', 'Instrumental', 'موسيقى فقط'], ['ns-kara', 'karaoke', 'Minus-one (-1) bed', 'مسار مرافقة (-1)']]
        .map(([id, key, en, ar]) => `<label class="switch"><input type="checkbox" id="${id}" ${prefill[key] ? 'checked' : ''} /><span class="track"></span>${t(en, ar)}</label>`).join('')}
    </div>`;
  openModal({
    title: t('New song', 'أغنية جديدة'),
    body,
    actions: [
      { label: t('Cancel', 'إلغاء') },
      {
        label: `${t('Create song', 'إنشاء الأغنية')}`, kind: 'btn-primary', onClick: (dlg) => {
          const q = (s) => dlg.querySelector(s);
          const song = createSong({
            ...prefill,
            title: q('#ns-title').value.trim() || t('Untitled song', 'أغنية بلا عنوان'),
            language: q('#ns-lang').value,
            mode: q('#ns-mode').value,
            route: dlg.querySelector('input[name="ns-route"]:checked')?.value || 'general',
            voiceAttached: q('#ns-voice').checked,
            duet: q('#ns-duet').checked,
            instrumental: q('#ns-inst').checked,
            karaoke: q('#ns-kara').checked,
          });
          location.hash = `#/song/${song.id}/${prefill.style ? 'style' : 'overview'}`;
        },
      },
    ],
    onMount: (dlg) => setTimeout(() => dlg.querySelector('#ns-title')?.focus(), 50),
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
