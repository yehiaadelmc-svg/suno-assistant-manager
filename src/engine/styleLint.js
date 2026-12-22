// Style Box analyzer — implements the guide's Style Box rules for Suno v6,
// including strict Forbidden Style Box Content enforcement and auto-cleanup:
//   1. No BPM
//   2. No specific musical key / pitch-locked tuning
//   3. No vocal gender or gendered vocal register
//   4. No word "live"
//   5. No languages/dialects except Arabic, Egyptian, Khaleeji, Kuwaiti
import { LIMITS, SPECTRAL_CLAUSE, FIREWALL_EXCLUDES, KARAOKE_EXCLUDES, KARAOKE_PHRASE } from './knowledge.js';

const GENRE_WORDS = [
  'pop', 'rock', 'jazz', 'soul', 'neo-soul', 'r&b', 'rnb', 'funk', 'disco', 'house', 'techno', 'trap', 'drill', 'hip-hop', 'hip hop', 'rap', 'boom bap',
  'metal', 'metalcore', 'punk', 'grunge', 'indie', 'folk', 'country', 'bluegrass', 'americana', 'blues', 'gospel', 'reggae', 'dub', 'dancehall', 'reggaeton',
  'salsa', 'bachata', 'tango', 'flamenco', 'bossa', 'samba', 'afrobeats', 'afrobeat', 'amapiano', 'highlife', 'ballad', 'lounge', 'swing', 'big band', 'edm', 'dubstep',
  'drum & bass', 'drum and bass', 'dnb', 'garage', 'synthwave', 'synth-pop', 'city pop', 'anime', 'cinematic', 'orchestral', 'score',
  'ambient', 'post-rock', 'neoclassical', 'classical', 'baroque', 'opera', 'operatic', 'chamber', 'choir', 'a cappella', 'tarab', 'shaabi', 'mahraganat', 'khaleeji',
  'sawt', 'samri', 'khabiti', 'dabke', 'maqsoum', 'chiptune', 'lo-fi', 'lofi', 'chillhop', 'phonk', 'hyperpop', 'shoegaze', 'emo', 'ska', 'zouk',
  'musical', 'cabaret', 'show tune', 'soundtrack', 'trance', 'electro', 'electronic', 'breakbeat', 'jungle', 'downtempo', 'trip-hop', 'art-pop', 'chanson',
  'mawwal', 'raï', 'rai', 'qawwali', 'fado', 'cumbia', 'merengue', 'kizomba', 'gqom', 'kwaito', 'soca', 'calypso', 'polka', 'waltz', 'march', 'bolero', 'rumba',
  'chillout', 'vaporwave', 'hard dance', 'underscore', 'backing bed', 'minus-one', 'karaoke', 'accompaniment',
];
const VOCAL_WORDS = ['vocal', 'vocals', 'voice', 'voices', 'singer', 'singers', 'vocalist', 'vocalists', 'duet', 'choir', 'belt', 'belted', 'croon', 'crooning', 'lead', 'mc', 'rapper', 'chant', 'chants', 'whispered', 'harmonies'];
const VAGUE = ['emotional', 'masterpiece', 'amazing', 'beautiful', 'best', 'perfect', 'high quality', 'high-quality', 'awesome', 'incredible', 'epic masterpiece', 'viral', 'hit song', 'grammy', 'catchy', 'professional', 'studio quality', '4k', 'hd'];
const LOW_END = ['deep', 'heavy', 'thick', 'dark', 'muddy', 'boomy', 'massive', 'sludgy', 'murky'];
const AIR_WORDS = ['up front', 'upfront', 'foregrounded', 'uncluttered midrange', 'high-end air', 'air', 'crisp', 'clarity', 'clear', 'open low-mids', 'open defined low-mids', 'ribbon', 'sparkl', 'presence', 'transient', 'silky', 'bright'];
const ARABIC_GEO = ['arabic', 'arab', 'egyptian', 'egypt', 'khaleeji', 'kuwaiti', 'kuwait', 'cairo', 'oriental', 'middle eastern', 'middle-eastern', 'maqam', 'darbuka', 'darabuka', 'tabla', 'riq', 'oud', 'qanun', 'mirwas', 'teeran', 'tasfeeq', 'saidi', 'baladi', 'maqsoum', 'shaabi', 'tarab', 'sawt', 'samri', 'khabiti'];
const ARTISTS = ['beyonce', 'beyoncé', 'drake', 'taylor swift', 'adele', 'the weeknd', 'billie eilish', 'ed sheeran', 'rihanna', 'kanye', 'eminem', 'bruno mars', 'michael jackson', 'amr diab', 'umm kulthum', 'om kalthoum', 'fairuz', 'fairouz', 'abdel halim', 'mohamed mounir', 'elissa', 'nancy ajram', 'tamer hosny', 'wegz', 'abdul majeed abdullah', 'mohammed abdu', 'kazem', 'capo', 'coldplay', 'radiohead', 'metallica', 'queen', 'beatles', 'daft punk'];

const INSTRUMENT_WORDS = ['piano', 'guitar', 'bass', 'drums', 'kick', 'snare', 'rimshot', 'hi-hat', 'hi-hats', 'violin', 'viola', 'cello', 'strings', 'synth', 'pad', 'organ', 'rhodes', 'wurlitzer', 'sax', 'saxophone', 'trumpet', 'flugelhorn', 'trombone', 'brass', 'horn', 'flute', 'clarinet', 'oud', 'qanun', 'ney', 'nay', 'darbuka', 'darabuka', 'tabla', 'riq', 'cajon', 'shaker', 'tambourine', 'harp', 'accordion', 'banjo', 'mandolin', 'ukulele', 'harmonica', 'marimba', 'vibraphone', '808', 'choir', 'percussion', 'congas', 'bongos', 'timpani', 'kanun', 'mizmar', 'rababa', 'frame drum', 'mirwas', 'teeran'];

// Forbidden languages/dialects (everything outside Arabic, Egyptian, Khaleeji, Kuwaiti)
export const ALLOWED_LANGUAGES = ['Arabic', 'Egyptian', 'Khaleeji', 'Kuwaiti'];

const FORBIDDEN_LANG_WORDS = [
  'english', 'french', 'spanish', 'portuguese', 'lusophone', 'italian', 'italo', 'german', 'dutch', 'flemish',
  'japanese', 'korean', 'chinese', 'mandarin', 'cantonese', 'mandopop',
  'hindi', 'urdu', 'punjabi', 'bengali', 'tamil', 'telugu', 'sanskrit', 'marathi', 'gujarati',
  'persian', 'farsi', 'turkish', 'anatolian', 'greek', 'russian', 'ukrainian', 'czech', 'slovak',
  'hungarian', 'romanian', 'bulgarian', 'serbian', 'croatian', 'bosnian', 'albanian', 'balkan',
  'swedish', 'norwegian', 'danish', 'finnish', 'icelandic', 'scandinavian', 'nordic',
  'irish', 'gaelic', 'scottish', 'welsh', 'celtic', 'british', 'britpop', 'american',
  'hebrew', 'yiddish', 'armenian', 'georgian', 'kurdish', 'pashto', 'amharic', 'somali', 'tamasheq',
  'swahili', 'yoruba', 'igbo', 'hausa', 'zulu', 'xhosa', 'wolof', 'lingala',
  'pidgin', 'patois', 'creole', 'cajun',
  'tagalog', 'filipino', 'thai', 'vietnamese', 'indonesian', 'malay', 'balinese', 'javanese', 'khmer', 'burmese', 'tibetan', 'mongolian',
  'latin',
  // Non-allowed regional dialects / national labels
  'levantine', 'shami', 'lebanese', 'syrian', 'palestinian', 'jordanian', 'iraqi',
  'saudi', 'bahraini', 'emirati', 'qatari', 'omani', 'yemeni', 'hijazi', 'gulf', 'khaliji', 'arabian', 'arabi',
  'moroccan', 'algerian', 'tunisian', 'libyan', 'maghrebi', 'darija', 'sudanese', 'nubian', 'andalusian',
  'cairene', 'alexandrian', 'upper-egyptian',
  // Other language-linked demonyms & regional tags
  'brazilian', 'mexican', 'cuban', 'cubano', 'dominican', 'puerto rican', 'colombian', 'argentine', 'peruvian', 'iberian',
  'jamaican', 'trinidadian', 'trinidad', 'caribbean', 'antillean',
  'nigerian', 'congolese', 'ghanaian', 'malian', 'tuareg', 'ethiopian', 'ethio', 'african',
  'indian', 'hindustani', 'carnatic', 'bollywood', 'asian',
  'k-pop', 'j-pop', 'j-rock', 'eurodance', 'european', 'parisian', 'viennese', 'thracian', 'romani', 'gypsy', 'verismo', 'uk',
];

const lc = (s) => (s || '').toLowerCase();
const has = (text, word) => new RegExp(`(^|[^a-z])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i').test(text);
const findAll = (text, words) => words.filter((w) => has(text, w));
const uniq = (arr) => [...new Set(arr.map((x) => x.trim()).filter(Boolean))];

// 1. Forbidden BPM detector
export function findForbiddenBpm(text = '') {
  const hits = text.match(/\b(?:at\s+|around\s+|approx\.?\s+|~\s*)?\d{2,3}(?:\s*[–-]\s*\d{2,3})?\s*bpm\b|\bbpm\b/gi) || [];
  return uniq(hits);
}

// 2. Forbidden specific musical key / pitch-locked tuning detector
const KEY_RES = [
  /\b(?:in\s+the\s+key\s+of|key\s+of|pitched\s+in|tuned\s+to)\s+[A-Ga-g](?:[#b♯♭]|-(?:flat|sharp)|\s+(?:flat|sharp))?(?:\s*(?:major|minor|maj|min|dorian|phrygian|lydian|mixolydian|aeolian|locrian))?\b/gi,
  /\b[A-G](?:[#b♯♭]|-(?:flat|sharp)|\s+(?:flat|sharp))?\s*(?:-|\s+)(?:major|minor|dorian|phrygian|lydian|mixolydian|aeolian|locrian|harmonic\s+minor|melodic\s+minor|standard)\b/g,
  /\b[a-g](?:[#♯]|-(?:flat|sharp))(?:\s*(?:-|\s+)?(?:major|minor|maj|min|m|dorian|phrygian|lydian|mixolydian|aeolian|locrian))?\b/gi,
  /\b(?:Bb|Eb|Ab|Db|Gb)(?:\s*(?:-|\s+)?(?:major|minor|maj|min|m))?\b/g,
  /\b[A-G](?:maj|min|m)\b/g,
  /\bdrop-[A-Ga-g][#b♯♭]?\b/gi,
  /\bDADGAD\b/gi,
  /\b[A-G]-clarinet\b/g,
  /\b(?:minor-key|major-key|key-lift|key\s+modulation|key\s+change)\b/gi,
  /\b(?:hijaz|rast|bayati|saba|nahawand|sikah|huzam|kurd|ajam|nikriz|maqam|phrygian|dorian|lydian|mixolydian|locrian|aeolian)\b/gi,
];

export function findForbiddenKeys(text = '') {
  const hits = [];
  for (const re of KEY_RES) {
    const m = text.match(re);
    if (m) hits.push(...m);
  }
  return uniq(hits);
}

// 3. Forbidden vocal gender / gendered vocal register detector
const DIRECT_GENDER_RE = /\b(male-female|male|female|man|woman|men|women|boy|girl|boys|girls|boyish|girlish|masculine|feminine|frontman|frontwoman|diva|divas|crooner|crooners|co-ed|falsetto)\b/gi;
const VOCAL_REGISTER_RE = /\b(bass-baritone|mezzo-soprano|baritone-tenor|falsetto-tenor|baritone|tenor|alto|contralto|soprano|mezzo)\b(?!\s+(?:(?:and|&|or)\s+(?:baritone|tenor|alto|soprano)\s+)?(?:sax|saxophone|guitar|flute|horn|trombone|clarinet|ukulele|recorder)s?\b)/gi;

export function findForbiddenGender(text = '') {
  const g1 = text.match(DIRECT_GENDER_RE) || [];
  const g2 = text.match(VOCAL_REGISTER_RE) || [];
  return uniq([...g1, ...g2]);
}

// 4. Forbidden word "live" detector
export function findForbiddenLive(text = '') {
  return uniq(text.match(/\blive\b/gi) || []);
}

// 5. Forbidden languages detector (only Arabic, Egyptian, Khaleeji, Kuwaiti allowed)
const FORBIDDEN_LANG_RE = new RegExp(
  `(^|[^a-zA-Z])(${FORBIDDEN_LANG_WORDS.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?=[^a-zA-Z]|$)`,
  'gi',
);

export function findForbiddenLanguages(text = '') {
  const hits = [];
  let m;
  FORBIDDEN_LANG_RE.lastIndex = 0;
  while ((m = FORBIDDEN_LANG_RE.exec(text)) !== null) hits.push(m[2]);
  if (/\bPolish\b/.test(text)) hits.push('Polish');
  return uniq(hits);
}

// 6. Hard-banned noisy street/chant genre tokens (v2.0 calibrated guardrail)
const BANNED_GENRE_TOKENS_RE = /\b(mahraganat|shaabi|shailat|chelat|shelat)\b/gi;
export function findForbiddenGenres(text = '') {
  return uniq(text.match(BANNED_GENRE_TOKENS_RE) || []);
}

const MINUS_ONE_BANNED_LEAD_RES = [
  ['solo violin', /\bsolo\s+violin\b/i],
  ['unison violins', /\bunison\s+(?:studio\s+)?violins\b/i],
  ['saxophone', /\bsax(?:ophone)?\b/i],
  ['trumpet', /\btrumpet\b/i],
  ['oud', /\boud\b/i],
  ['ney flute', /\b(?:wooden\s+)?n[ea]y(?:\s+flute)?\b/i],
  ['qanun', /\b[qk]anun\b/i],
  ['sitar', /\bsitar\b/i],
  ['synth lead', /\bsynth\s+lead\b/i],
  ['whistle', /\bwhistle\b/i],
  ['choir', /\bchoir\b/i],
];

export function splitExclude(ex) {
  return (ex || '').split(/[,;\n]/).map((s) => s.trim()).filter(Boolean);
}

export function analyzeStyle(style, exclude = '', ctx = {}) {
  const text = (style || '').trim();
  const low = lc(text);
  const findings = [];
  const add = (level, id, en, ar, fix) => findings.push({ level, id, msg: { en, ar }, fix });

  const chars = text.length;
  const first120 = low.slice(0, 120);
  const first100 = low.slice(0, 100);
  const sentences = text.split(/[;.](?!\d)/).map((s) => s.trim()).filter(Boolean);
  const commas = (text.match(/,/g) || []).length;
  const genres = findAll(first120, GENRE_WORDS);
  const vocals = findAll(first120, VOCAL_WORDS);
  const instruments = findAll(low, INSTRUMENT_WORDS);

  const badBpm = findForbiddenBpm(text);
  const badKeys = findForbiddenKeys(text);
  const badGender = findForbiddenGender(text);
  const badLive = findForbiddenLive(text);
  const badLangs = findForbiddenLanguages(text);
  const badGenres = findForbiddenGenres(text);
  const forbiddenCount = badBpm.length + badKeys.length + badGender.length + badLive.length + badLangs.length + badGenres.length;

  const metrics = { chars, sentences: sentences.length, commas, instruments: instruments.length, forbiddenCount, genres, vocals };

  if (!chars) {
    add('info', 'empty', 'Start with a sub-genre + era anchor, pick a Quick Studio Core, or load a prompt from the library.', 'ابدأ بنوع فرعي مقترن بحقبة، أو اختر نواة استوديو سريعة، أو حمّل أمراً من المكتبة.');
    return { metrics, findings, score: 0 };
  }

  // Strict Forbidden Style Box Content (5 rules + calibrated v2.0 hard-banned tokens)
  if (badBpm.length) {
    add('error', 'forbidden-bpm', `Forbidden Style Box content — BPM (${badBpm.slice(0, 3).join(', ')}). Remove numeric BPM and use a Perceived Pulse descriptor instead.`, `محتوى ممنوع في صندوق الأسلوب — سرعة BPM (${badBpm.slice(0, 3).join('، ')}). احذف رقم السرعة واستخدم وصف النبض المحسوس بدلاً منه.`, 'scrub-forbidden');
  }
  if (badKeys.length) {
    add('error', 'forbidden-key', `Forbidden Style Box content — specific key/scale/maqam (${badKeys.slice(0, 3).join(', ')}). Leave the pitch & scale unlocked to avoid Arabic quarter-tone clashes.`, `محتوى ممنوع في صندوق الأسلوب — مفتاح أو سلم أو مقام محدد (${badKeys.slice(0, 3).join('، ')}). اترك الطبقة والسلم مفتوحين لمنع تصادم أرباع التون.`, 'scrub-forbidden');
  }
  if (badGender.length) {
    add('error', 'forbidden-gender', `Forbidden Style Box content — vocal gender/register (${badGender.slice(0, 4).join(', ')}). Keep vocal descriptions gender-neutral.`, `محتوى ممنوع في صندوق الأسلوب — جنس أو طبقة المغني (${badGender.slice(0, 4).join('، ')}). اجعل وصف الصوت محايداً بلا جنس.`, 'scrub-forbidden');
  }
  if (badLive.length) {
    add('error', 'forbidden-live', 'Forbidden Style Box content — the word “live” summons concert crowd bleed and PA reverb. Use acoustic studio band / room tracking wording.', 'محتوى ممنوع في صندوق الأسلوب — كلمة «live» تستدعي ضجيج الجمهور وصدى المسرح. استخدم أوصاف الاستوديو والغرفة.', 'scrub-forbidden');
  }
  if (badLangs.length) {
    add('error', 'forbidden-lang', `Forbidden Style Box content — language/origin (${badLangs.slice(0, 4).join(', ')}). Only Arabic, Egyptian, Khaleeji, and Kuwaiti are allowed.`, `محتوى ممنوع في صندوق الأسلوب — لغة/هوية غير مسموحة (${badLangs.slice(0, 4).join('، ')}). المسموح فقط: Arabic وEgyptian وKhaleeji وKuwaiti.`, 'scrub-forbidden');
  }
  if (badGenres.length) {
    add('error', 'forbidden-genre', `Hard-banned noisy genre token (${badGenres.join(', ')}) degrades v6 studio separation. Replace with concrete acoustic/percussion groove language.`, `وسم نوع محظور (${badGenres.join('، ')}) يضعف نقاء فصل المسارات في v6. استبدله بوصف إيقاعي واستوديوي ملموس.`, 'scrub-forbidden');
  }
  if (forbiddenCount === 0) {
    add('pass', 'forbidden-clean', 'Zero forbidden terms (no BPM, key/maqam, vocal gender, “live”, banned street tokens, or non-allowed languages).', 'خالٍ تماماً من المحظورات (بلا BPM أو مفتاح/مقام أو جنس صوتي أو كلمة live أو وسوم محظورة أو لغات غير مسموحة).');
  }

  // Length window (350–650 optimal, hard cap 999)
  if (chars > LIMITS.styleMax) add('error', 'len-max', `${chars} characters — exceeds the ${LIMITS.styleMax}-character hard cap.`, `${chars} حرفاً — يتجاوز الحد الأقصى (${LIMITS.styleMax} حرفاً).`);
  else if (chars > LIMITS.styleIdeal) add('warn', 'len-high', `${chars} characters — above the ${LIMITS.styleMin}–${LIMITS.styleIdeal} calibrated sweet spot; stacked synonyms cause prompt fatigue.`, `${chars} حرفاً — فوق النطاق المعاير ${LIMITS.styleMin}–${LIMITS.styleIdeal}؛ تكديس المترادفات يسبب إرهاق الأمر.`);
  else if (chars < LIMITS.styleFloor) add('error', 'len-floor', `${chars} characters — prompts under 120 characters rarely succeed.`, `${chars} حرفاً — الأوامر الأقصر من ١٢٠ حرفاً نادرة النجاح.`);
  else if (chars < LIMITS.styleMin) add('warn', 'len-low', `${chars} characters — below the ${LIMITS.styleMin}–${LIMITS.styleIdeal} calibrated window.`, `${chars} حرفاً — أقل من النطاق المعاير ${LIMITS.styleMin}–${LIMITS.styleIdeal}.`);
  else add('pass', 'len-ok', `${chars} characters — inside the ${LIMITS.styleMin}–${LIMITS.styleIdeal} calibrated sweet spot.`, `${chars} حرفاً — داخل النطاق المعاير ${LIMITS.styleMin}–${LIMITS.styleIdeal}.`);

  // Producer-brief structure
  if (sentences.length < 3 && chars >= LIMITS.styleFloor) add('warn', 'structure', 'Write 3–4 production sentences separated by “;” or “.” instead of one flat tag cloud.', 'اكتب ٣–٤ جمل إنتاجية مفصولة بـ «;» أو «.» بدلاً من سحابة وسوم مسطحة.');
  else if (sentences.length >= 3) add('pass', 'structure-ok', `${sentences.length} production sentences — reads as a director’s brief.`, `${sentences.length} جمل إنتاجية — يُقرأ كموجز إخراجي.`);
  if (commas > 22) add('warn', 'fatigue', `${commas} commas — 15+ overlapping descriptors trigger prompt fatigue. Keep commas for 2–4 items inside one layer.`, `${commas} فاصلة — أكثر من ١٥ وصفاً متداخلاً يسبب إرهاق الأمر. اقصر الفاصلة على ٢–٤ عناصر داخل الطبقة الواحدة.`);

  // Front-loading
  if (!genres.length) add('warn', 'genre-front', 'No clear genre in the first 120 characters — attention weight is highest at the start.', 'لا يوجد نوع واضح في أول ١٢٠ حرفاً — وزن الانتباه أعلى في المطلع.');
  else add('pass', 'genre-front-ok', `Genre anchored early: ${genres.slice(0, 3).join(', ')}.`, `النوع مثبّت في المطلع: ${genres.slice(0, 3).join('، ')}.`);

  if (!ctx.instrumental && !ctx.karaoke && !ctx.voiceAttached) {
    if (!vocals.length) add('warn', 'vocal-front', 'Genre and gender-neutral vocal character should both sit inside the first 120 characters.', 'يُفضّل ذكر النوع والطابع الصوتي (دون تحديد الجنس) ضمن أول ١٢٠ حرفاً.');
    else add('pass', 'vocal-front-ok', 'Gender-neutral vocal anchor inside the first 120 characters.', 'طابع الغناء مثبّت ضمن أول ١٢٠ حرفاً بلا تحديد جنس.');
  }

  // Other forbidden constructs
  const neg = text.match(/\b(no|without|avoid|never|don'?t|non)\s+[a-z0-9-]+/gi);
  if (neg) add('error', 'negation', `Inline negation (${[...new Set(neg)].slice(0, 3).join(', ')}) often summons the very element. Move it to Exclude Styles as a bare noun.`, `النفي داخل الأسلوب (${[...new Set(neg)].slice(0, 3).join('، ')}) يستدعي العنصر المنفي ذاته. انقله إلى Exclude Styles كاسم مجرد.`, 'move-negations');
  if (/[[\]]/.test(text)) add('error', 'brackets', 'Square brackets belong in the Lyrics Box, not the Style Box.', 'الأقواس المربعة مكانها صندوق الكلمات لا صندوق الأسلوب.');
  if (/\/{2,}|\*{3,}|is_max_mode|max_mode:/i.test(text)) add('error', 'fake-codes', 'Legacy fake codes (///, *****, [Is_MAX_MODE]) are noise to v6.', 'الأكواد الوهمية الموروثة (///، *****، [Is_MAX_MODE]) ضجيج لا يفهمه v6.', 'scrub-forbidden');
  const dsp = text.match(/-?\d+(\.\d+)?\s*(lufs|dbfs|db|dbtp|ms)\b|\b(lufs|dbfs|432\s*hz)\b|ratio\s*\d+:\d+|\b\d+:\d+\s*ratio|(reverb|delay|compression|mix)\s*:?\s*\d+\s*%/gi);
  if (dsp) add('error', 'dsp', `Raw DSP/tuning figures (${dsp.slice(0, 2).join(', ')}) — the engine has no DAW parser. Describe the sound instead.`, `معاملات معالجة أو تردد خام (${dsp.slice(0, 2).join('، ')}) — لا يوجد مفسر DAW في المحرك. صِف الصوت بدلاً منها.`, 'scrub-forbidden');
  if (/\benergy\s*:?\s*\d{1,2}\s*\/\s*10\b|\b\d{1,2}\s*\/\s*10\s*energy\b/i.test(text)) add('warn', 'raw-energy', 'Replace raw “energy X/10” ratios with calibrated dynamic arc prose.', 'استبدل نسبة «energy X/10» الخام بوصف نصي معاير للقوس الديناميكي.');
  if (/\b\d{1,2}:\d{2}\b/.test(text) && !/\d+:\d+\s*ratio/i.test(text)) add('error', 'timestamps', 'Timestamps (e.g. “silence at 0:45”) are ignored — use section tags in the lyrics.', 'التوقيت بالثواني (مثل silence at 0:45) يُهمل — استخدم وسوم الأقسام في الكلمات.');
  const vague = findAll(low, VAGUE);
  if (vague.length) add('warn', 'vague', `Floating evaluative words (${vague.join(', ')}) pull toward the default pop gravity well. Use concrete production language.`, `الصفات التقييمية العائمة (${vague.join('، ')}) تسحب المسار نحو جاذبية البوب النمطية. استخدم لغة إنتاج ملموسة.`);
  const artists = findAll(low, ARTISTS);
  if (artists.length) add('error', 'artists', `Artist/filtered names (${artists.join(', ')}) get rewritten or misfire. Translate the signature into sonic language.`, `أسماء فنانين أو كلمات مُرشّحة (${artists.join('، ')}) يُعاد كتابتها أو تنحرف. ترجم البصمة إلى لغة صوتية.`);

  // Spectral physics
  const lowEnd = findAll(low, LOW_END);
  const hasAir = AIR_WORDS.some((w) => low.includes(w));
  if (lowEnd.length >= 3 && !hasAir) add('warn', 'low-stack', `Low-weight stacking (${lowEnd.join(', ')}) chokes v6’s already rolled-off highs.`, `تكديس مفردات الثقل (${lowEnd.join('، ')}) يخنق ترددات v6 العليا المنحدرة أصلاً.`);
  if (!hasAir) add('warn', 'spectral', 'No v6 spectral compensation clause — add air/clarity wording at the end.', 'لا توجد جملة تعويض طيفي لـ v6 — أضف وصف الهواء والنقاء في الختام.', 'append-spectral');
  else add('pass', 'spectral-ok', 'Spectral compensation present — counters v6’s 2–12 kHz roll-off.', 'جملة التعويض الطيفي موجودة — تعالج انحدار 2–12 kHz.');

  // Instrument count
  if (instruments.length > 7) add('warn', 'players', `${instruments.length} instruments named — 3–5 kinetic players avoid 1–3 kHz collisions with the singer.`, `${instruments.length} آلات مذكورة — ٣–٥ آلات حركية تمنع التصادم مع المغني في 1–3 kHz.`);
  else if (instruments.length > 5) add('info', 'players-rhythm', `${instruments.length} instrument words (rhythm section included) — make sure only 3–5 are melodic players competing near the voice.`, `${instruments.length} كلمات آلات (مع قسم الإيقاع) — تأكد أن ٣–٥ فقط آلات لحنية قريبة من نطاق الصوت.`);
  else if (instruments.length >= 3) add('pass', 'players-ok', `${instruments.length} players named — within the 3–5 target.`, `${instruments.length} آلات — ضمن النطاق ٣–٥.`);

  // Cultural firewall
  const exItems = splitExclude(exclude).map(lc);
  if (ctx.route === 'firewall') {
    const leak = findAll(first100, ARABIC_GEO);
    if (leak.length) add('error', 'firewall', `Genre-Slot Firewall breached: “${leak.join(', ')}” in the first 100 characters summons Eastern percussion.`, `اختراق جدار العزل: «${leak.join('، ')}» في أول ١٠٠ حرف يستدعي آلات إيقاع شرقية.`);
    else add('pass', 'firewall-ok', 'Firewall intact — no Arabic/geographic cue in the opening slot.', 'جدار العزل سليم — لا إشارة عربية أو جغرافية في المطلع.');
    const missing = FIREWALL_EXCLUDES.filter((w) => !exItems.some((x) => x.includes(w)));
    if (missing.length) add('warn', 'firewall-ex', `Arm Exclude Styles with: ${missing.join(', ')}.`, `سلّح Exclude Styles بـ: ${missing.join('، ')}.`, 'add-firewall');
  }

  // Syncopated Cover Fidelity guard (S2_COVER_FIDELITY)
  if (ctx.scenario === 'S2_COVER_FIDELITY' && /\b(adagio|unhurried|floating)\b/i.test(text)) {
    add('warn', 'cover-drag', 'Cover Fidelity (S2): “adagio / unhurried / floating” drags syncopated uploaded demo melodies — switch Pulse to Measured Walking or Tight Locked Mid-Tempo.', 'وضع حفظ اللحن (S2): كلمات adagio / unhurried / floating تُبطئ الألحان المرفوعة المتزامنة — بدّل النبض إلى متوسط محكم.');
  }

  // Karaoke / minus-one
  if (ctx.karaoke) {
    if (/\binstrumental\b/i.test(text)) add('warn', 'karaoke-word', 'Replace “instrumental” with accompaniment wording — it invites a lead instrument into the vocal pocket.', 'استبدل كلمة instrumental بصياغة المرافقة — فهي تستدعي آلة تعزف خط الغناء.', 'karaoke-phrase');
    const bannedLeads = MINUS_ONE_BANNED_LEAD_RES.filter(([, re]) => re.test(text)).map(([name]) => name);
    if (/\b(solo|lead (guitar|synth|melody)|hook)\b/i.test(text) || bannedLeads.length) {
      const detail = bannedLeads.length ? ` (${bannedLeads.slice(0, 4).join(', ')})` : '';
      add('warn', 'karaoke-solo', `Do not name melodic lead instruments${detail} in a -1 backing bed — keep 1–3 kHz open for the human singer.`, `لا تسمِّ آلات صولو أو قيادة لحنية${detail} في مسار مرافقة -1 — أبقِ نطاق 1–3 kHz مفتوحاً للمطرب.`);
    }
    const missingK = KARAOKE_EXCLUDES.filter((w) => !exItems.some((x) => x.includes(w)));
    if (missingK.length) add('warn', 'karaoke-ex', `Lock Exclude Styles on: ${missingK.join(', ')}.`, `اقفل Exclude Styles على: ${missingK.join('، ')}.`, 'add-karaoke');
  }

  // Exclude box hygiene
  if (exclude) {
    if (/\bno\s+/i.test(exclude)) add('warn', 'ex-no', 'Exclude Styles takes bare nouns — drop the word “no”.', 'خانة Exclude Styles تأخذ أسماء مجردة — احذف كلمة no.', 'clean-exclude');
    if (exclude.length > LIMITS.excludeMax) add('error', 'ex-len', 'Exclude Styles is capped at 1,000 characters.', 'خانة Exclude Styles محدودة بـ ١٬٠٠٠ حرف.');
    if (exItems.length > 6) add('info', 'ex-count', `${exItems.length} exclusions — 2–4 decisive items work best.`, `${exItems.length} استبعادات — ٢–٤ عناصر حاسمة تعمل أفضل.`);
    const conflicts = exItems.filter((x) => x.length > 2 && low.includes(x));
    if (conflicts.length) add('warn', 'ex-conflict', `Conflict: “${conflicts.join(', ')}” is both requested and excluded.`, `تعارض: «${conflicts.join('، ')}» مطلوب ومستبعد في آن واحد.`);
  }

  const weights = { error: 18, warn: 7, info: 2, pass: 0 };
  const score = Math.max(0, Math.min(100, 100 - findings.reduce((s, f) => s + weights[f.level], 0)));
  return { metrics, findings, score };
}

// Deterministic scrubber for all 5 Forbidden Style Box rules + v2.0 guardrails
export function scrubForbiddenStyle(style = '') {
  let s = String(style || '').trim();
  if (!s) return '';

  // 0. Strip legacy fake codes & raw 432Hz / LUFS / dBFS tokens
  s = s.replace(/\[\s*Is_MAX_MODE[^\]]*\]/gi, '');
  s = s.replace(/\b-?\d+(?:\.\d+)?\s*(?:lufs|dbfs)\b/gi, '');
  s = s.replace(/\b(?:432\s*hz|lufs|dbfs)\b/gi, '');

  // 1. Remove BPM numbers & "at/around NNN BPM"
  s = s.replace(/\b(?:at\s+|around\s+|approx\.?\s+|~\s*)?\d{2,3}(?:\s*[–-]\s*\d{2,3})?\s*bpm\b/gi, '');
  s = s.replace(/\bbpm\b/gi, '');

  // 2. Clean specific musical keys, scales, maqam names & pitch-locked tunings
  s = s.replace(/\b(?:in\s+the\s+key\s+of|key\s+of|pitched\s+in|tuned\s+to)\s+[A-Ga-g](?:[#b♯♭]|-(?:flat|sharp)|\s+(?:flat|sharp))?(?:\s*(?:major|minor|maj|min|dorian|phrygian|lydian|mixolydian|aeolian|locrian))?\b/gi, '');
  s = s.replace(/\bin\s+[A-G](?:[#b♯♭]|-(?:flat|sharp)|\s+(?:flat|sharp))?\s*(?:-|\s+)(?:major|minor|dorian|phrygian|lydian|mixolydian|aeolian|locrian)\b/g, '');
  s = s.replace(/\b[A-G](?:[#b♯♭]|-(?:flat|sharp)|\s+(?:flat|sharp))?\s*(?:-|\s+)(?:major|minor|dorian|phrygian|lydian|mixolydian|aeolian|locrian)\b/g, 'expressive harmonic');
  s = s.replace(/\b[A-G][#b♯♭]?-standard\b/g, 'downtuned');
  s = s.replace(/\b[a-g](?:[#♯]|-(?:flat|sharp))(?:\s*(?:-|\s+)?(?:major|minor|maj|min|m|dorian|phrygian|lydian|mixolydian|aeolian|locrian))?\b/gi, 'harmonic');
  s = s.replace(/\b(?:Bb|Eb|Ab|Db|Gb)(?:\s*(?:-|\s+)?(?:major|minor|maj|min|m))?\b/g, 'warm harmonic');
  s = s.replace(/\b[A-G](?:maj|min|m)\b/g, '');
  s = s.replace(/\bdrop-[A-Ga-g][#b♯♭]?\b/gi, 'low downtuned');
  s = s.replace(/\bDADGAD\b/gi, 'open-modal');
  s = s.replace(/\b[A-G]-clarinet\b/g, 'woody clarinet');
  s = s.replace(/\bminor-key\b/gi, 'melancholic');
  s = s.replace(/\bmajor-key\b/gi, 'open-harmonic');
  s = s.replace(/\b(?:half-step\s+)?key(?:-|\s+)(?:lift|modulation|change)\b/gi, 'harmonic lift');
  s = s.replace(/\b(?:maqam\s+)?(?:hijaz|rast|bayati|saba|nahawand|sikah|huzam|kurd|ajam|nikriz)\b/gi, 'microtonal');
  s = s.replace(/\bmaqam\b/gi, 'microtonal');
  s = s.replace(/\b(?:phrygian|dorian|lydian|mixolydian|locrian|aeolian)\b/gi, 'modal');

  // 2b. Clean hard-banned street/chant tokens -> clean studio groove wording
  s = s.replace(/\bmahraganat\b/gi, 'high-energy Egyptian street-percussion');
  s = s.replace(/\bshaabi\b/gi, 'energetic Egyptian urban folk-pop');
  s = s.replace(/\b(?:shailat|chelat|shelat)\b/gi, 'poetic Khaleeji vocal chant');

  // 3. Clean "live" -> calibrated v2.0 auto_replacements & natural studio equivalents
  s = s.replace(/\belectronic-(?:meets-)?live\b/gi, 'hybrid electronic-acoustic');
  s = s.replace(/\blive-and-MPC\b/gi, 'acoustic-and-MPC');
  s = s.replace(/\blive-off-the-floor\b/gi, 'natural studio room');
  s = s.replace(/\blive[- ]recording\b/gi, 'natural studio room tracking');
  s = s.replace(/\blive-room\b/gi, 'warm studio-room');
  s = s.replace(/\blive\s+room\b/gi, 'studio room');
  s = s.replace(/\blive[- ]band\b/gi, 'acoustic studio band');
  s = s.replace(/\blive[- ]drums\b/gi, 'tight acoustic studio drum kit');
  s = s.replace(/\blive-drum\b/gi, 'acoustic-drum');
  s = s.replace(/\blive[- ]strings\b/gi, 'unison studio string section');
  s = s.replace(/\blive[- ]brass\b/gi, 'tight studio horn section');
  s = s.replace(/\blive-studio\b/gi, 'organic-studio');
  s = s.replace(/\blive\s+studio\b/gi, 'warm studio');
  s = s.replace(/\blive\b/gi, 'organic');

  // 4. Clean vocal gender & gendered vocal registers (protecting instrument registers like tenor sax / baritone guitar)
  const instProt = [];
  s = s.replace(/\b((?:baritone|tenor|alto|soprano)(?:\s+(?:and|&|or)\s+(?:baritone|tenor|alto|soprano))?\s+(?:sax|saxophone|guitar|flute|horn|trombone|clarinet|ukulele|recorder)s?)\b/gi, (_, m) => {
    instProt.push(m);
    return `__INST_REG_${instProt.length - 1}__`;
  });

  s = s.replace(/\b(?:male\s+and\s+female|female\s+and\s+male|male-female|co-ed)\s+duet\b/gi, 'two-voice duet');
  s = s.replace(/\b(?:male\s+and\s+female|female\s+and\s+male|male\s*\/\s*female|female\s*\/\s*male)\b/gi, 'layered');
  s = s.replace(/\b(?:male|female)-register\b/gi, 'expressive');
  s = s.replace(/\bfalsetto-tenor\b/gi, 'head-voice vocal');
  s = s.replace(/\bfalsetto\b/gi, 'head-voice');
  s = s.replace(/\b(?:diva|divas)\b/gi, 'powerhouse vocal');
  s = s.replace(/\b(?:crooner|crooners)\b/gi, 'close-miked vocalist');
  s = s.replace(/\b(?:(?:male|female)\s+)?(?:bass-baritone|mezzo-soprano|baritone-tenor|baritone|tenor|alto|contralto|soprano|mezzo)\b/gi, 'lead vocal');
  s = s.replace(/\b(?:male-female|male|female|man|woman|men|women|boy|girl|boys|girls|boyish|girlish|masculine|feminine|frontman|frontwoman|co-ed)\b/gi, '');
  s = s.replace(/\blead vocal\s+(?=(?:lead\s+)?(?:vocal|vocals|vocalist|voice|mc|rapper|duet|choir)\b)/gi, '');
  s = s.replace(/\b(vocal|vocals|lead)\s+lead vocal\b/gi, '$1');
  s = s.replace(/\bpowerhouse vocal\s+(?=vocal|vocals|lead\b)/gi, 'powerhouse ');

  s = s.replace(/__INST_REG_(\d+)__/g, (_, i) => instProt[Number(i)]);

  // 5. Normalize regional variants to allowed {Arabic, Egyptian, Khaleeji, Kuwaiti} & strip all other languages
  s = s.replace(/\b(?:Arabian\s+Gulf|Gulf|Khaliji|Saudi|Bahraini|Emirati|Qatari|Omani|Hijazi)\b/gi, 'Khaleeji');
  s = s.replace(/\b(?:Upper-Egyptian|Cairene|Alexandrian)\b/gi, 'Egyptian');
  s = s.replace(/\b(?:Levantine|Shami|Lebanese(?:-dialect)?|Syrian|Palestinian|Jordanian|Iraqi|Moroccan|Algerian|Tunisian|Maghrebi|Darija|Sudanese|Nubian|Yemeni|Andalusian)\s+Arabic\b/gi, 'Arabic');
  s = s.replace(/\b(?:Levantine|Shami|Lebanese(?:-dialect)?)\b/gi, 'Arabic');
  s = s.replace(/\bFrench[- ]horn(s?)\b/gi, 'orchestral horn$1');
  s = s.replace(/\bFrench[- ]touch\b/gi, 'analog filter-house');
  s = s.replace(/\bK-pop\b/gi, 'modern dance-pop');
  s = s.replace(/\bJ-pop\b/gi, 'bright synth-pop');
  s = s.replace(/\bJ-rock\b/gi, 'melodic alt-rock');
  s = s.replace(/\bMandopop\b/gi, 'orchestral pop');
  s = s.replace(/\bItalo-disco\b/gi, 'analog synth-disco');
  s = s.replace(/\bBritpop\b/gi, 'melodic guitar-pop');
  s = s.replace(/\bEurodance\b/gi, 'high-energy club dance');
  s = s.replace(/\bEthio-jazz\b/gi, 'modal groove-jazz');
  s = s.replace(/\bSpaghetti-Western(?:\s+frontier)?\b/gi, 'desert-frontier');
  s = s.replace(/\bAfro-(?:Cuban|Peruvian|Brazilian|Celtic|Caribbean)\b/gi, 'polyrhythmic');
  s = s.replace(/\bEast-African-influenced\b/gi, 'polyrhythmic');
  s = s.replace(/\bUK[- ]garage\b/gi, '2-step garage');
  s = s.replace(/\bUK[- ](?:drill|bass|funky|hardcore|club|style)\b/gi, (m) => m.replace(/^UK[- ]/i, ''));
  s = s.replace(/\bbilingual\b/gi, 'expressive');

  // Remove "in <ForbiddenLang> (and|/ <ForbiddenLang>)" and hyphenated language compounds cleanly
  const langPat = FORBIDDEN_LANG_WORDS.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  s = s.replace(new RegExp(`\\bin\\s+(?:${langPat}|Polish)(?:\\s*(?:and|\\/|-)\\s*(?:${langPat}|Polish))*\\b`, 'gi'), '');
  s = s.replace(new RegExp(`\\b(?:${langPat})(?:[-/](?:${langPat}|accented|dialect|style|inspired|tinged|influenced|club|primitive))+\\b`, 'gi'), '');
  s = s.replace(new RegExp(`\\b(?:${langPat})\\b`, 'gi'), '');
  s = s.replace(/\bPolish\b/g, '');

  // Tidy orphan hyphens/slashes, duplicate adjacent words, articles, punctuation, and sentence capitalization
  s = s.replace(/(^|[\s,;])[-–/]+(?=\s|[,;.]|$)/g, '$1');
  s = s.replace(/-(?=[\s,;.]|$)/g, '');
  s = s.replace(/(?<=^|[\s,;])-/g, '');
  s = s.replace(/\s{2,}/g, ' ');
  s = s.replace(/\b([a-zA-Z]{3,})\s+\1\b/gi, '$1');
  s = s.replace(/\b(a|an)\s+(?=[aeiouAEIOU]\w*\b)/g, (_, art) => (art[0] === 'A' ? 'An ' : 'an '));
  s = s.replace(/\ban\s+(?=[^aeiouAEIOU\s]\w*\b)/gi, (m) => (m[0] === 'A' ? 'A ' : 'a '));
  s = s.replace(/(?<=^|\s)(?:in|with|and|of)\s*(?=[,;.]|$)/gi, '');
  s = s.replace(/\s+,/g, ',').replace(/\s+;/g, ';').replace(/\s+\./g, '.');
  s = s.replace(/,(?:\s*,)+/g, ',').replace(/,\s*;/g, ';').replace(/;(?:\s*;)+/g, ';').replace(/[,;]\s*\./g, '.');
  s = s.replace(/(^|;\s*),\s*/g, '$1');
  s = s.replace(/\s{2,}/g, ' ').trim();
  s = s.replace(/(^|\.\s+)([a-z])/g, (_, pre, ch) => pre + ch.toUpperCase());
  return s;
}

// Quick fixes ---------------------------------------------------------------
export function moveNegations(style, exclude) {
  const found = [];
  const cleaned = style.replace(/\b(?:no|without|avoid|never|don'?t|non)\s+([a-z0-9-]+(?:\s+(?:drums|guitar|vocals|synths?|bass|reverb|autotune|percussion|hi-hats))?)/gi, (_, w) => {
    found.push(w.trim());
    return '';
  }).replace(/\s+,/g, ',').replace(/,\s*,/g, ',').replace(/;\s*;/g, ';').replace(/\s{2,}/g, ' ').replace(/,\s*([;.])/g, '$1').trim();
  const ex = mergeExclude(exclude, found);
  return { style: cleaned, exclude: ex };
}

export function mergeExclude(exclude, items) {
  const cur = splitExclude(exclude);
  const set = new Set(cur.map(lc));
  items.forEach((i) => { if (i && !set.has(lc(i))) { cur.push(i); set.add(lc(i)); } });
  return cur.join(', ');
}

export function cleanExclude(exclude) {
  return splitExclude(exclude).map((x) => x.replace(/^no\s+/i, '')).join(', ');
}

export function appendSpectral(style) {
  const s = style.trim().replace(/[;.,\s]+$/, '');
  return s ? `${s}; ${SPECTRAL_CLAUSE}.` : `${SPECTRAL_CLAUSE}.`;
}

export function composeSlots(slots, vocalsFirst = false) {
  const order = vocalsFirst ? ['vocal', 'identity', 'pulse', 'players', 'arc', 'spectral'] : ['identity', 'pulse', 'vocal', 'players', 'arc', 'spectral'];
  const parts = order.map((k) => (slots[k] || '').trim().replace(/[;.\s]+$/, '')).filter(Boolean);
  if (!parts.length) return '';
  const out = parts.join('; ');
  return out.charAt(0).toUpperCase() + out.slice(1) + '.';
}

export function applyStyleFix({ style = '', exclude = '' }, fix) {
  if (fix === 'scrub-forbidden') return { style: scrubForbiddenStyle(style), exclude };
  if (fix === 'append-spectral') return { style: appendSpectral(style), exclude };
  if (fix === 'move-negations') return moveNegations(style, exclude);
  if (fix === 'add-firewall') return { style, exclude: mergeExclude(exclude, FIREWALL_EXCLUDES) };
  if (fix === 'add-karaoke') return { style, exclude: mergeExclude(exclude, KARAOKE_EXCLUDES) };
  if (fix === 'clean-exclude') return { style, exclude: cleanExclude(exclude) };
  if (fix === 'karaoke-phrase') {
    const s = style.replace(/\binstrumental( version| track)?\b/gi, '').replace(/\s{2,}/g, ' ').trim();
    return { style: s.includes('minus-one backing bed') ? s : `${KARAOKE_PHRASE}; ${s}`.replace(/;\s*$/, ''), exclude };
  }
  return { style, exclude };
}
