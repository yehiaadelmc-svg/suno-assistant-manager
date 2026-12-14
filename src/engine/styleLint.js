// Style Box analyzer — implements the guide's Style Box rules for Suno v6.
// Returns metrics plus a list of findings: { level: 'error'|'warn'|'info'|'pass', id, msg:{en,ar}, fix? }
import { LIMITS, SPECTRAL_CLAUSE, FIREWALL_EXCLUDES, KARAOKE_EXCLUDES, KARAOKE_PHRASE } from './knowledge.js';

const GENRE_WORDS = [
  'pop', 'rock', 'jazz', 'soul', 'neo-soul', 'r&b', 'rnb', 'funk', 'disco', 'house', 'techno', 'trap', 'drill', 'hip-hop', 'hip hop', 'rap', 'boom bap',
  'metal', 'metalcore', 'punk', 'grunge', 'indie', 'folk', 'country', 'bluegrass', 'americana', 'blues', 'gospel', 'reggae', 'dub', 'dancehall', 'reggaeton',
  'salsa', 'bachata', 'tango', 'flamenco', 'bossa', 'samba', 'afrobeats', 'amapiano', 'highlife', 'ballad', 'lounge', 'swing', 'big band', 'edm', 'dubstep',
  'drum & bass', 'drum and bass', 'dnb', 'garage', 'synthwave', 'synth-pop', 'city pop', 'k-pop', 'j-pop', 'anime', 'cinematic', 'orchestral', 'score',
  'ambient', 'post-rock', 'neoclassical', 'classical', 'baroque', 'opera', 'chamber', 'choir', 'a cappella', 'tarab', 'shaabi', 'mahraganat', 'khaleeji',
  'sawt', 'samri', 'khabiti', 'dabke', 'maqsoum', 'chiptune', 'lo-fi', 'lofi', 'chillhop', 'phonk', 'hyperpop', 'shoegaze', 'emo', 'ska', 'zouk',
  'musical', 'cabaret', 'show tune', 'soundtrack', 'trance', 'electro', 'electronic', 'breakbeat', 'jungle', 'downtempo', 'trip-hop', 'art-pop', 'chanson',
  'mawwal', 'raï', 'rai', 'qawwali', 'fado', 'cumbia', 'merengue', 'kizomba', 'gqom', 'kwaito', 'soca', 'calypso', 'polka', 'waltz', 'march',
  'underscore', 'backing bed', 'minus-one', 'karaoke', 'accompaniment',
];
const VOCAL_WORDS = ['male', 'female', 'vocal', 'vocals', 'voice', 'singer', 'baritone', 'tenor', 'alto', 'contralto', 'soprano', 'mezzo', 'falsetto', 'crooner', 'rapper', 'choir', 'belt', 'croon', 'lead', 'mc'];
const GENDER_REGISTER = ['male', 'female', 'baritone', 'tenor', 'alto', 'contralto', 'soprano', 'mezzo', 'bass-baritone', 'man', 'woman', 'boy', 'girl'];
const VAGUE = ['emotional', 'masterpiece', 'amazing', 'beautiful', 'best', 'perfect', 'high quality', 'high-quality', 'awesome', 'incredible', 'epic masterpiece', 'viral', 'hit song', 'grammy', 'catchy', 'professional', 'studio quality', '4k', 'hd'];
const LOW_END = ['deep', 'heavy', 'thick', 'dark', 'muddy', 'boomy', 'massive', 'sludgy', 'murky'];
const AIR_WORDS = ['up front', 'upfront', 'high-end air', 'air', 'crisp', 'clarity', 'clear', 'open low-mids', 'open defined low-mids', 'ribbon', 'sparkl', 'presence', 'transient', 'silky', 'bright'];
const ARABIC_GEO = ['arabic', 'arab', 'egyptian', 'egypt', 'khaleeji', 'gulf', 'kuwaiti', 'saudi', 'emirati', 'levantine', 'lebanese', 'syrian', 'iraqi', 'oriental', 'middle eastern', 'middle-eastern', 'maqam', 'darbuka', 'darabuka', 'tabla', 'riq', 'oud', 'qanun', 'saidi', 'baladi', 'maqsoum', 'shaabi', 'tarab'];
const QUARTER_TONE_MAQAMS = ['rast', 'bayati', 'saba', 'sikah', 'huzam'];
const STRICT_GRID = ['house', 'techno', 'trap', 'drill', 'dnb', 'drum & bass', 'drum and bass', 'dubstep', 'garage', 'trance', 'edm', 'phonk', 'hardstyle', 'jungle', 'four-on-the-floor', 'reggaeton', 'amapiano'];
const FREE_FLOW = ['ballad', 'jazz', 'rubato', 'adagio', 'bossa', 'lounge', 'ambient', 'chamber', 'neoclassical', 'tarab', 'mawwal'];
const ARTISTS = ['beyonce', 'beyoncé', 'drake', 'taylor swift', 'adele', 'the weeknd', 'billie eilish', 'ed sheeran', 'rihanna', 'kanye', 'eminem', 'bruno mars', 'michael jackson', 'amr diab', 'umm kulthum', 'om kalthoum', 'fairuz', 'fairouz', 'abdel halim', 'mohamed mounir', 'elissa', 'nancy ajram', 'tamer hosny', 'wegz', 'abdul majeed abdullah', 'mohammed abdu', 'kazem', 'capo', 'coldplay', 'radiohead', 'metallica', 'queen', 'beatles', 'daft punk'];

const INSTRUMENT_WORDS = ['piano', 'guitar', 'bass', 'drums', 'kick', 'snare', 'rimshot', 'hi-hat', 'hi-hats', 'violin', 'viola', 'cello', 'strings', 'synth', 'pad', 'organ', 'rhodes', 'wurlitzer', 'sax', 'saxophone', 'trumpet', 'flugelhorn', 'trombone', 'brass', 'horn', 'flute', 'clarinet', 'oud', 'qanun', 'ney', 'darbuka', 'darabuka', 'tabla', 'riq', 'cajon', 'shaker', 'tambourine', 'harp', 'accordion', 'banjo', 'mandolin', 'ukulele', 'harmonica', 'marimba', 'vibraphone', '808', 'choir', 'percussion', 'congas', 'bongos', 'timpani', 'kanun', 'mizmar', 'rababa', 'frame drum', 'mirwas', 'teeran'];

const lc = (s) => (s || '').toLowerCase();
const has = (text, word) => new RegExp(`(^|[^a-z])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z]|$)`, 'i').test(text);
const findAll = (text, words) => words.filter((w) => has(text, w));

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
  const hasBpm = /\b\d{2,3}\s*bpm\b/i.test(text);

  const metrics = { chars, sentences: sentences.length, commas, instruments: instruments.length, hasBpm, genres, vocals };

  if (!chars) {
    add('info', 'empty', 'Start with a sub-genre + era anchor, or load a prompt from the library.', 'ابدأ بنوع فرعي مقترن بحقبة، أو حمّل أمراً من المكتبة.');
    return { metrics, findings, score: 0 };
  }

  // Length window
  if (chars > LIMITS.styleMax) add('error', 'len-max', `${chars} characters — Custom Mode caps the Style Box at 1,000.`, `${chars} حرفاً — يتوقف صندوق الأسلوب في Custom Mode عند ١٬٠٠٠ حرف.`);
  else if (chars > LIMITS.styleIdeal) add('warn', 'len-high', `${chars} characters — above the 385–650 sweet spot; stacked synonyms cause prompt fatigue.`, `${chars} حرفاً — فوق النطاق الأمثل ٣٨٥–٦٥٠؛ تكديس المترادفات يسبب إرهاق الأمر.`);
  else if (chars < LIMITS.styleFloor) add('error', 'len-floor', `${chars} characters — prompts under 120 characters rarely succeed.`, `${chars} حرفاً — الأوامر الأقصر من ١٢٠ حرفاً نادرة النجاح.`);
  else if (chars < LIMITS.styleMin) add('warn', 'len-low', `${chars} characters — below the 385–650 window used by featured songs.`, `${chars} حرفاً — أقل من نافذة ٣٨٥–٦٥٠ التي تستخدمها الأغاني المميزة.`);
  else add('pass', 'len-ok', `${chars} characters — inside the 385–650 sweet spot.`, `${chars} حرفاً — داخل النطاق الأمثل ٣٨٥–٦٥٠.`);

  // Producer-brief structure
  if (sentences.length < 3 && chars >= LIMITS.styleFloor) add('warn', 'structure', 'Write 3–4 production sentences separated by “;” or “.” instead of one flat tag cloud.', 'اكتب ٣–٤ جمل إنتاجية مفصولة بـ «;» أو «.» بدلاً من سحابة وسوم مسطحة.');
  else if (sentences.length >= 3) add('pass', 'structure-ok', `${sentences.length} production sentences — reads as a director’s brief.`, `${sentences.length} جمل إنتاجية — يُقرأ كموجز إخراجي.`);
  if (commas > 22) add('warn', 'fatigue', `${commas} commas — 15+ overlapping descriptors trigger prompt fatigue. Keep commas for 2–4 items inside one layer.`, `${commas} فاصلة — أكثر من ١٥ وصفاً متداخلاً يسبب إرهاق الأمر. اقصر الفاصلة على ٢–٤ عناصر داخل الطبقة الواحدة.`);

  // Front-loading
  if (!genres.length) add('warn', 'genre-front', 'No clear genre in the first 120 characters — attention weight is highest at the start.', 'لا يوجد نوع واضح في أول ١٢٠ حرفاً — وزن الانتباه أعلى في المطلع.');
  else add('pass', 'genre-front-ok', `Genre anchored early: ${genres.slice(0, 3).join(', ')}.`, `النوع مثبّت في المطلع: ${genres.slice(0, 3).join('، ')}.`);

  if (ctx.voiceAttached) {
    const gr = findAll(low, GENDER_REGISTER);
    if (gr.length) add('warn', 'voice-gender', `A Voice is attached — remove gender/register words (${gr.join(', ')}); the Voice already carries them.`, `بصمة Voice مرفقة — احذف أوصاف الجنس والطبقة (${gr.join('، ')})؛ البصمة تحملها مسبقاً.`);
    else add('pass', 'voice-gender-ok', 'Voice attached and no gender/register words — clean.', 'بصمة مرفقة بلا أوصاف جنس أو طبقة — سليم.');
  } else if (!ctx.instrumental) {
    if (!vocals.length) add('warn', 'vocal-front', 'Genre and voice should both sit inside the first 120 characters (Vocals-First rule).', 'يجب أن يقع النوع والصوت معاً ضمن أول ١٢٠ حرفاً (قاعدة الصوت أولاً).');
    else add('pass', 'vocal-front-ok', 'Voice described inside the first 120 characters.', 'الصوت موصوف ضمن أول ١٢٠ حرفاً.');
    if (!/\b(male|female|man|woman|boy|girl|duet|choir)\b/i.test(text)) add('warn', 'gender', '75% of creators leave the voice on default and get look-alike vocals. State male or female explicitly.', '٧٥٪ من الصناع يتركون الصوت افتراضياً فيحصلون على أصوات متشابهة. حدد male أو female صراحة.');
  }

  // Forbidden constructs
  const neg = text.match(/\b(no|without|avoid|never|don'?t|non)\s+[a-z0-9-]+/gi);
  if (neg) add('error', 'negation', `Inline negation (${[...new Set(neg)].slice(0, 3).join(', ')}) often summons the very element. Move it to Exclude Styles as a bare noun.`, `النفي داخل الأسلوب (${[...new Set(neg)].slice(0, 3).join('، ')}) يستدعي العنصر المنفي ذاته. انقله إلى Exclude Styles كاسم مجرد.`, 'move-negations');
  if (/[[\]]/.test(text)) add('error', 'brackets', 'Square brackets belong in the Lyrics Box, not the Style Box.', 'الأقواس المربعة مكانها صندوق الكلمات لا صندوق الأسلوب.');
  if (/\/{2,}|\*{3,}|is_max_mode|max_mode:/i.test(text)) add('error', 'fake-codes', 'Legacy fake codes (///, *****, [Is_MAX_MODE]) are noise to v6.', 'الأكواد الوهمية الموروثة (///، *****، [Is_MAX_MODE]) ضجيج لا يفهمه v6.');
  const dsp = text.match(/-?\d+(\.\d+)?\s*(lufs|db|dbtp|ms)\b|ratio\s*\d+:\d+|\b\d+:\d+\s*ratio|(reverb|delay|compression|mix)\s*:?\s*\d+\s*%/gi);
  if (dsp) add('error', 'dsp', `Raw DSP figures (${dsp.slice(0, 2).join(', ')}) — the engine has no DAW parser. Describe the sound instead.`, `معاملات معالجة رقمية خام (${dsp.slice(0, 2).join('، ')}) — لا يوجد مفسر DAW في المحرك. صِف الصوت بدلاً منها.`);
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

  // BPM schools
  const strict = findAll(low, STRICT_GRID);
  const free = findAll(low, FREE_FLOW);
  if (strict.length && !hasBpm) add('info', 'bpm-strict', `Strict-grid style (${strict[0]}) — an explicit BPM curbs v6’s slow drift on Duration: Auto.`, `أسلوب ذو إيقاع صارم (${strict[0]}) — رقم BPM صريح يكبح نزوع v6 للبطء.`);
  if (free.length && hasBpm && !strict.length) add('info', 'bpm-free', 'Expressive style with a fixed BPM — consider replacing it with a bass-kick lock phrase for natural flex.', 'أسلوب تعبيري برقم BPM ثابت — جرّب استبداله بجملة قفل الباص بالركلة لمرونة طبيعية.');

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
  if (ctx.route === 'regional') {
    const mq = findAll(low, QUARTER_TONE_MAQAMS);
    if (mq.length && !/quarter-tone|microtonal/i.test(text)) add('warn', 'maqam', `Maqam ${mq.join(', ')} needs “quarter-tone scale tuning, microtonal quarter-tone inflections” to break equal-temperament bias.`, `مقام ${mq.join('، ')} يحتاج إلى quarter-tone scale tuning, microtonal quarter-tone inflections لكسر انحياز السلم المتساوي.`);
  }

  // Karaoke / minus-one
  if (ctx.karaoke) {
    if (/\binstrumental\b/i.test(text)) add('warn', 'karaoke-word', 'Replace “instrumental” with accompaniment wording — it invites a lead instrument into the vocal pocket.', 'استبدل كلمة instrumental بصياغة المرافقة — فهي تستدعي آلة تعزف خط الغناء.', 'karaoke-phrase');
    if (/\b(solo|lead (guitar|synth|melody)|hook)\b/i.test(text)) add('warn', 'karaoke-solo', 'Do not name any melodic solo instrument in a -1 bed.', 'لا تسمِّ أي آلة صولو لحنية في مسار -1.');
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
