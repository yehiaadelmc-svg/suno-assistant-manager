// Settings advisor — maps a production goal or S1–S10 calibrated matrix scenario to Suno v6 slider and gate rules.
import { COSTS, LOW_LOAD_UTC } from './knowledge.js';
import { SETTINGS_MATRIX } from './taxonomy.js';

export { SETTINGS_MATRIX };

export const GOALS = [
  { id: 'final', label: { en: 'Final master', ar: 'نسخة ماستر نهائية' }, desc: { en: 'Engineered blueprint, release-ready render', ar: 'مخطط مهندَس وتوليد جاهز للإصدار' } },
  { id: 'draft', label: { en: 'Prosody draft', ar: 'مسودة فحص الوزن' }, desc: { en: 'Test phrasing & pronunciation fast', ar: 'اختبار التقطيع والنطق بسرعة' } },
  { id: 'cover', label: { en: 'Genre-transfer cover', ar: 'Cover لنقل النوع' }, desc: { en: 'Keep the melody, new genre', ar: 'احفظ اللحن بنوع جديد' } },
  { id: 'relay', label: { en: 'Wild → v6 relay', ar: 'تتابع Wild ← v6' }, desc: { en: 'Catch soul on wild, polish on v6', ar: 'اقتنص الروح على wild واصقلها على v6' } },
  { id: 'voice', label: { en: 'My saved Voice', ar: 'بصمة صوتي المحفوظة' }, desc: { en: 'Generate with a Voices fingerprint', ar: 'توليد ببصمة من قائمة Voices' } },
  { id: 'karaoke', label: { en: 'Minus-one (-1) bed', ar: 'مسار مرافقة (-1)' }, desc: { en: 'Open 1–3 kHz pocket for a studio singer', ar: 'نطاق 1–3 kHz مفتوح للمطرب' } },
  { id: 'duet', label: { en: 'Duet', ar: 'ثنائي غنائي' }, desc: { en: 'Two contrasting voices', ar: 'صوتان متباينان' } },
  { id: 'experimental', label: { en: 'Experimental hybrid', ar: 'هجين تجريبي' }, desc: { en: 'Avant-garde collisions on wild', ar: 'تصادمات طليعية على wild' } },
];

export const FAMILIES = [
  { id: 'polished', label: { en: 'Polished / layered', ar: 'مصقول ومتعدد الطبقات' }, hint: { en: 'pop, vocal jazz, neo-soul, dense Arabic lyrics', ar: 'بوب، جاز غنائي، نيو-سول، نصوص عربية كثيفة' } },
  { id: 'raw', label: { en: 'Raw / organic', ar: 'خام وعضوي' }, hint: { en: 'rock, raw soul, acoustic Khaleeji ballad', ar: 'روك، سول خام، بالاد خليجي أكوستيك' } },
  { id: 'heavy', label: { en: 'Heavy / hybrid', ar: 'ثقيل وهجين' }, hint: { en: 'metal, metalcore, wild fusions', ar: 'ميتال، ميتالكور، اندماجات جامحة' } },
  { id: 'electronic', label: { en: 'Compressed electronic', ar: 'إلكتروني مضغوط' }, hint: { en: 'trap, synthwave, techno, house', ar: 'تراب، سينثويف، تكنو، هاوس' } },
  { id: 'acoustic', label: { en: 'Acoustic / orchestral', ar: 'أكوستيك وأوركسترالي' }, hint: { en: 'acoustic studio ensembles, strings, choirs', ar: 'فرق استوديو أكوستيك، وتريات، كورال' } },
];

const fmtDur = (sec) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;
const mid = (r) => (r ? Math.round((r[0] + r[1]) / 2) : null);

export function scenarioToSettingsPatch(scenarioId, minutes = 3.5) {
  const sc = SETTINGS_MATRIX.find((x) => x.id === scenarioId) || SETTINGS_MATRIX[0];
  const durSec = Math.round(minutes * 60);
  const maxMode = sc.maxMode === 'auto_over_2m' ? durSec > 120 : Boolean(sc.maxMode);
  let duration = '';
  if (sc.id === 'S1_TEXT_BLUEPRINT' || sc.id === 'S5_ORGANIC_GRIT') {
    duration = fmtDur(Math.min(360, durSec + 15));
  }
  const goalMap = {
    S1_TEXT_BLUEPRINT: 'final',
    S2_COVER_FIDELITY: 'cover',
    S3_COVER_INJECT: 'cover',
    S4_COVER_GENRE_SWAP: 'cover',
    S5_ORGANIC_GRIT: 'final',
    S6_WILD_POLISH: 'relay',
    S7_HOOK_SEED: 'cover',
    S8_VOICE_CLONE: 'voice',
    S9_MINUS_ONE: 'karaoke',
    S10_DIALECT_DRAFT: 'draft',
  };
  return {
    scenario: sc.id,
    goal: goalMap[sc.id] || 'final',
    model: sc.model,
    variety: 0,
    maxMode,
    styleInf: mid(sc.styleBand) ?? 80,
    weirdness: mid(sc.weirdBand) ?? 20,
    audioInf: mid(sc.audioBand),
    duration,
    instrumental: Boolean(sc.instrumental),
    excludeLock: sc.excludeLock || '',
  };
}

export function advise({ goal = 'final', family = 'polished', minutes = 3.5, divergent = false }) {
  const r = {
    model: 'v6', variety: 'Off (0)', maxMode: false, style: [80, 85], weird: [20, 30], audio: null,
    instrumental: false, duration: null, steps: [], notes: [], warnings: [], passes: 1,
  };
  const dur = Math.round(minutes * 60);
  const long = dur > 120;
  const L = (en, ar) => ({ en, ar });

  if (family === 'raw') { r.model = 'v6-wild'; r.weird = [15, 25]; r.notes.push(L('Controlled v6-wild paradox: low Weirdness keeps the organic grit without structural collapse.', 'مفارقة v6-wild المنضبطة: Weirdness منخفض يحفظ الخشونة العضوية دون تفكك بنيوي.')); }
  if (family === 'heavy') { r.model = 'v6-wild'; r.weird = [15, 30]; }
  if (family === 'electronic') { r.style = [80, 95]; r.weird = [20, 35]; }
  if (family === 'acoustic') { r.style = [80, 90]; r.weird = [15, 25]; }

  switch (goal) {
    case 'draft':
      r.model = 'v6-mini'; r.maxMode = false; r.style = [75, 80]; r.weird = [30, 40];
      r.notes.push(L('Use a simplified two-sentence brief — you are testing phrasing, not production.', 'استخدم موجزاً مبسطاً من جملتين — أنت تختبر التقطيع لا الإنتاج.'));
      r.warnings.push(L('Never release v6-mini output commercially.', 'لا تعتمد مخرجات v6-mini للإصدار التجاري.'));
      break;
    case 'final':
      r.maxMode = long && family !== 'electronic';
      break;
    case 'cover':
      r.model = 'v6'; r.maxMode = true; r.audio = [15, 30]; r.style = [85, 90]; r.weird = [15, 25];
      r.notes.push(L('Low Audio Influence keeps the melody line without carrying over the original drums or flaws.', 'Audio Influence منخفض يحفظ خط اللحن دون نقل طبول أو عيوب التسجيل الأصلي.'));
      break;
    case 'relay':
      r.passes = 2;
      r.model = 'v6-wild → v6';
      r.steps.push({ title: L('Pass 1 · v6-wild (S5)', 'التمريرة ١ · v6-wild (S5)'), settings: ['Variety: Off', 'Weirdness: 15–25%', 'Style: 80–85%', 'Custom Duration (+15s)', '[End]'] });
      r.steps.push({ title: L('Pass 2 · Cover on v6 (S6)', 'التمريرة ٢ · Cover على v6 (S6)'), settings: ['Max Mode: On', 'Variety: Off', 'Audio: 65–75%', 'Style: 75–85%', 'Weirdness: 10–20%'] });
      r.maxMode = true; r.audio = [65, 75]; r.style = [75, 85]; r.weird = [10, 20];
      r.notes.push(L('Preserving all of v6-wild’s grit through the cover can take two attempts.', 'حفظ كامل خشونة v6-wild أثناء التغطية قد يتطلب محاولتين.'));
      break;
    case 'voice':
      r.maxMode = true; r.audio = [80, 85]; r.style = [45, 60]; r.weird = [10, 25];
      r.warnings.push(L('Remove gender and register words from the Style Box — the Voice carries them.', 'احذف أوصاف الجنس والطبقة من صندوق الأسلوب — البصمة تحملها.'));
      r.notes.push(L('If the Voice drifts in big choruses: upgrade to Voice (new), Audio 80–85%, or pair with your Custom Model.', 'إذا انجرفت البصمة في اللازمات الكبيرة: رقِّها إلى Voice (new) وAudio 80–85٪ أو ادمجها مع نموذجك المخصص.'));
      break;
    case 'karaoke':
      r.model = 'v6'; r.instrumental = true; r.maxMode = true; r.style = [85, 90]; r.weird = [10, 20];
      r.notes.push(L('Swap “instrumental” for: accompaniment arrangement, minus-one backing bed, chordal comping only, open melodic center in upper midrange.', 'استبدل instrumental بـ: accompaniment arrangement, minus-one backing bed, chordal comping only, open melodic center in upper midrange.'));
      r.warnings.push(L('Exclude: lead melody, solos, counter-melodies, vocal-like hooks. No parentheses in lyrics.', 'استبعد: lead melody, solos, counter-melodies, vocal-like hooks. ولا أقواس هلالية في الكلمات.'));
      r.notes.push(L('Rescue plan: generate with a guide vocal, then remove it with Split from Mix in Studio 2.0.', 'خطة الإنقاذ: ولّد بغناء إرشادي ثم احذفه عبر Split from Mix في Studio 2.0.'));
      break;
    case 'duet':
      r.model = 'v6'; r.maxMode = true; r.style = [75, 90]; r.weird = [20, 35];
      r.notes.push(L('State the relationship gender-neutrally in the Style Box: contrasting two-voice duet, solo verse 1, contrasting verse 2, shared chorus.', 'حدد العلاقة بدون جنس في صندوق الأسلوب: contrasting two-voice duet, solo verse 1, contrasting verse 2, shared chorus.'));
      r.notes.push(L('Safer path: render solo first, then convert via Cover (Max On) or assemble in Studio 2.0.', 'المسار الأضمن: ولّد بصوت مفرد أولاً ثم حوّل عبر Cover (Max On) أو اجمع في Studio 2.0.'));
      break;
    case 'experimental':
      r.model = 'v6-wild'; r.style = [65, 80]; r.weird = family === 'heavy' ? [50, 85] : [35, 65];
      r.notes.push(L('Weirdness 50–85% is reserved for hybrid exploration or growl/scream vocals; avoid going over 90%.', 'نطاق Weirdness 50–85٪ مخصص للاستكشاف الهجين أو الغناء الحاد؛ تجنب تجاوز ٩٠٪.'));
      r.notes.push(L('Once you catch lightning, polish the winner via Cover on v6.', 'عندما تقتنص النسخة الاستثنائية، اصقلها عبر Cover على v6.'));
      break;
    default: break;
  }

  if (divergent && goal !== 'cover' && goal !== 'relay') {
    r.variety = 'High–Max (2–4)';
    r.warnings.push(L('Variety above 0 rewrites your Style Box behind the scenes — only for deliberate theatrical reinterpretations.', 'Variety فوق الصفر يعيد كتابة صندوق الأسلوب خلف الكواليس — فقط لقراءات مسرحية متعمدة.'));
  }

  // Calibrated +15s tight buffer rule (+ [End])
  if (r.model.includes('wild') || goal === 'experimental') {
    r.duration = fmtDur(Math.min(360, dur + 15));
    r.notes.push(L('v6-wild length is volatile — lock Custom Duration (target + 15s tight buffer) and end lyrics with [End].', 'مدة v6-wild متقلبة — اقفل Custom Duration (المدة + ١٥ ثانية) واختم الكلمات بـ [End].'));
  } else if (goal !== 'draft') {
    r.duration = fmtDur(Math.min(360, dur + 15));
  }
  if (dur + 15 > 300) r.warnings.push(L('Docs cap Custom Duration at 6:00; some web UIs stop at 5:00.', 'التوثيق يحدد Custom Duration بـ 6:00، وبعض واجهات الويب تتوقف عند 5:00.'));

  if (family === 'electronic' && r.maxMode && goal !== 'karaoke' && goal !== 'voice' && goal !== 'cover' && goal !== 'duet' && goal !== 'relay') r.maxMode = false;
  if (family === 'electronic') r.notes.push(L('Max Mode adds almost nothing audible on compressed trap/synthwave/techno — keep it Off to save credits.', 'Max Mode لا يضيف فرقاً مسموعاً في التراب والسينثويف والتكنو المضغوط — أبقِه مغلقاً لتوفير الأرصدة.'));
  if (r.maxMode && long) r.notes.push(L('Max Mode alone does not stop late-song degradation if the arrangement is crowded — keep the final chorus lean.', 'Max Mode وحده لا يمنع التدهور بعد 2:30 إذا ازدحم التوزيع — أبقِ اللازمة الأخيرة رشيقة.'));

  const perPress = r.maxMode ? COSTS.pressMax : COSTS.press;
  r.cost = goal === 'relay' ? COSTS.press + COSTS.pressMax : perPress;
  r.costNote = goal === 'relay'
    ? L('10 credits (wild pass) + 20 credits (Max cover) — two versions each.', '١٠ أرصدة (تمريرة wild) + ٢٠ رصيداً (Cover بـ Max) — نسختان لكل ضغطة.')
    : L(`${perPress} credits per press — two versions each. Listen to both before editing the prompt.`, `${perPress} رصيداً لكل ضغطة — نسختان. استمع للنسختين قبل تعديل النص.`);
  return r;
}

export function nextLowLoad(date = new Date()) {
  const d = new Date(date);
  const start = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), LOW_LOAD_UTC.start, 0, 0));
  const end = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), LOW_LOAD_UTC.end, 0, 0));
  if (d < start) return { start, end, active: false };
  if (d < end) return { start, end, active: true };
  start.setUTCDate(start.getUTCDate() + 1);
  end.setUTCDate(end.getUTCDate() + 1);
  return { start, end, active: false };
}

export function lintSettings(song, rec = null) {
  const st = song.settings || {};
  const findings = [];
  const add = (level, id, en, ar) => findings.push({ level, id, msg: { en, ar } });

  if (Number(st.variety) > 0) add('warn', 'set-variety', 'Locked Variety guardrail: keep Variety at Off (0) — non-zero rewrites your Style Box and causes melodic drift in covers.', 'بوابة Variety المعايرة: أبقِ Variety عند Off (0) — فتحها يعيد كتابة صندوق الأسلوب ويسبب انجراف اللحن.');
  if (st.model === 'v6-mini' && st.goal !== 'draft') add('error', 'set-mini', 'v6-mini is for prosody drafts only — never for a commercial final.', 'v6-mini لمسودات الوزن فقط — لا يُعتمد للإصدار النهائي.');
  if (st.model === 'v6-wild' && !st.duration) add('warn', 'set-wild-dur', 'v6-wild length is volatile (~50 s → ~7 min). Lock a Custom Duration (+15s buffer) and end lyrics with [End].', 'مدة v6-wild متقلبة (~٥٠ ثانية ← ~٧ دقائق). اقفل Custom Duration (+١٥ ثانية) واختم الكلمات بـ [End].');
  if (st.model === 'v6' && !st.duration && st.goal === 'final') add('info', 'set-v6-dur', 'v6 on Duration: Auto tends to drift slow — set Custom Duration to Estimated length + 15s tight buffer.', 'v6 على Duration: Auto يميل للبطء — اضبط Custom Duration على المدة المقدرة + ١٥ ثانية.');

  const dur = (st.duration || '').trim();
  if (dur) {
    const m = dur.match(/^(\d{1,2}):(\d{2})$/);
    if (!m || Number(m[2]) >= 60) add('error', 'set-dur-fmt', 'Duration must be valid m:ss with seconds 00–59 (e.g. 3:45).', 'يجب أن تكون المدة بصيغة د:ث صحيحة بثوانٍ بين 00 و59 (مثلاً 3:45).');
    else if (Number(m[1]) * 60 + Number(m[2]) > 360) add('error', 'set-dur-max', 'Custom Duration is capped at 6:00 (some web UIs stop at 5:00).', 'الحد الأقصى لـ Custom Duration هو 6:00 (بعض الواجهات تتوقف عند 5:00).');
  }

  if (st.scenario === 'S2_COVER_FIDELITY' && /\b(adagio|unhurried|floating)\b/i.test(song.style || '')) {
    add('warn', 'set-s2-drag', 'Scenario S2 (Demo Cover Fidelity): remove “adagio / unhurried / floating” from Style Box so syncopated uploaded melodies keep their tempo.', 'سيناريو S2 (حفظ لحن الديمو): احذف adagio / unhurried / floating من صندوق الأسلوب كي لا تتباطأ الألحان المتزامنة.');
  }
  if (song.voiceAttached && st.audioInf != null && st.audioInf < 75) add('warn', 'set-voice-audio', 'With a saved Voice (S8), keep Audio Influence around 80–85% to stop chorus drift.', 'مع بصمة Voice (S8) أبقِ Audio Influence بين 80–85٪ لمنع الانجراف.');
  if (st.weirdness > 90) add('warn', 'set-weird', 'Weirdness above 90% usually collapses structure.', 'Weirdness فوق ٩٠٪ يفكك الهيكل غالباً.');
  if (song.karaoke && !st.maxMode) add('info', 'set-karaoke-max', 'Minus-one beds (S9) benefit from Max Mode for a clean, open midrange.', 'مسارات المرافقة (S9) تستفيد من Max Mode لمنتصف ترددي نقي ومفتوح.');
  if (rec) {
    const out = (k, r) => r && st[k] != null && (st[k] < r[0] || st[k] > r[1]);
    if (out('styleInf', rec.style) || out('weirdness', rec.weird) || out('audioInf', rec.audio)) add('info', 'set-band', 'Some sliders sit outside the recommended band (shaded). That is fine if deliberate — change one variable per pass.', 'بعض المؤشرات خارج النطاق المقترح (المظلل). لا بأس إن كان متعمداً — غيّر متغيراً واحداً في كل تمريرة.');
  }
  return findings;
}
