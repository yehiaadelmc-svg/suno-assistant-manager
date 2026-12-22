// Lyrics Box analyzer — compound meta-tags, prosody budget and Arabic diction rules.
import { LIMITS } from './knowledge.js';

const AR_LETTER = /[\u0621-\u064A]/g;
const AR_HARAKAT = /[\u064B-\u0652]/g; // tanween, fatha, damma, kasra, shadda, sukun
const AR_SELECTIVE = /[\u0651\u0652]/g; // shadda + sukun (allowed / encouraged)
const AR_VOWEL_STRETCH_RE = /([اأإآويى])\1{2,}/gu;
const DIRECTIVE_WORDS = ['whisper', 'whispered', 'softly', 'spoken', 'echo', 'ad-lib', 'adlib', 'harmony', 'harmonies', 'snare', 'guitar', 'drum', 'fade', 'vocal', 'instrumental', 'chorus', 'verse', 'machine-gun', 'piano', 'beat', 'bridge', 'intro', 'outro', 'silence', 'repeat'];
const BREAK_RE = /^\[\s*(instrumental|solo|break|interlude|guitar solo|violin solo|sax solo|drop)/i;

const wordsOf = (line) => line.replace(/[()[\]"“”.,!?؟،…~:;]/g, ' ').split(/\s+/).filter(Boolean);
const isTag = (line) => /^\s*\[.*\]\s*$/.test(line);
const isArabic = (s) => (s.match(AR_LETTER) || []).length > (s.match(/[a-z]/gi) || []).length;

export function estimateSyllables(line) {
  const ws = wordsOf(line);
  let n = 0;
  for (const w of ws) {
    if (/[\u0621-\u064A]/.test(w)) {
      const letters = (w.match(AR_LETTER) || []).length;
      n += Math.max(1, Math.round(letters / 2.1));
    } else {
      const g = w.toLowerCase().replace(/e\b/, '').match(/[aeiouy]+/g);
      n += Math.max(1, g ? g.length : 1);
    }
  }
  return n;
}

export function parseSections(text) {
  const lines = (text || '').split(/\r?\n/);
  const sections = [];
  let cur = { tag: null, name: 'Untitled', lines: [], start: 0 };
  lines.forEach((raw, i) => {
    const line = raw.trim();
    if (isTag(line)) {
      if (cur.tag || cur.lines.length) sections.push(cur);
      const inner = line.slice(1, -1).trim();
      cur = { tag: line, name: inner.split(/[|\-–,]/)[0].trim() || inner, lines: [], start: i };
    } else if (line) {
      cur.lines.push(line);
    }
  });
  if (cur.tag || cur.lines.length) sections.push(cur);
  return sections;
}

function lintSungLines(sung, sections, add) {
  let capsHits = 0;
  let arabiziLines = 0;
  let mixedLines = 0;
  let digitLines = 0;
  let commaEnd = 0;
  let parenDirective = 0;
  let stretchLines = 0;
  sung.forEach(({ l, i }) => {
    const parens = l.match(/\(([^)]*)\)/g) || [];
    parens.forEach((p) => {
      if (DIRECTIVE_WORDS.some((w) => new RegExp(`\\b${w}`, 'i').test(p))) { parenDirective++; if (parenDirective <= 3) add('error', 'paren', `Line ${i + 1}: ${p} will be sung literally — put directions in [ ] only.`, `السطر ${i + 1}: ${p} سيُغنّى حرفياً — ضع التوجيهات داخل [ ] فقط.`, i); }
    });
    if (/[0-9\u0660-\u0669\u06F0-\u06F9]/.test(l)) { digitLines++; if (digitLines <= 3) add('warn', 'digits', `Line ${i + 1}: spell numbers out in letters (e.g. “twenty-four seven”, «ميت»).`, `السطر ${i + 1}: اكتب الأرقام بالحروف (مثل twenty-four seven و«ميت»).`, i); }
    if (AR_VOWEL_STRETCH_RE.test(l)) {
      AR_VOWEL_STRETCH_RE.lastIndex = 0;
      stretchLines++;
      if (stretchLines <= 3) {
        const sample = (l.match(/[\u0621-\u0652]*([اأإآويى])\1{2,}[\u0621-\u0652]*/u) || [''])[0];
        add('warn', 'ar-stretch', `Line ${i + 1}: stretched Arabic root vowels (${sample}) distort phoneme alignment — keep natural spelling.`, `السطر ${i + 1}: مطّ حروف المد العربية (${sample}) يشوّه محاذاة الفونيمات — اكتب الكلمة طبيعياً.`, i);
      }
    }
    if (/,\s*$|،\s*$/.test(l)) commaEnd++;
    const caps = (l.match(/\b[A-Z]{3,}\b/g) || []).filter((w) => !['MC', 'DJ'].includes(w));
    capsHits += caps.length;
    const latinWords = (l.match(/[A-Za-z][A-Za-z0-9']*/g) || []);
    if (latinWords.some((w) => /[a-z][2357983]|[2357983][a-z]/i.test(w))) arabiziLines++;
    else if (isArabic(l) && latinWords.length) mixedLines++;
    if (/~[.!…]|[.!?]{3,}~|~{2,}/.test(l)) add('info', 'marks', `Line ${i + 1}: more than two marks on one word confuses the note-length predictor.`, `السطر ${i + 1}: أكثر من رمزين على كلمة واحدة يربك متنبئ مدة النغمة.`, i);
  });
  if (parenDirective > 3) add('error', 'paren-more', `${parenDirective - 3} more parenthetical directions will be sung.`, `${parenDirective - 3} توجيهات أخرى بين أقواس هلالية ستُغنّى.`);
  if (digitLines > 3) add('warn', 'digits-more', `${digitLines} lines contain digits.`, `${digitLines} أسطر تحتوي أرقاماً.`);
  if (stretchLines > 3) add('warn', 'ar-stretch-more', `${stretchLines} lines contain stretched Arabic vowels.`, `${stretchLines} أسطر تحتوي مطّاً لحروف المد العربية.`);
  if (commaEnd) add('warn', 'comma-end', `${commaEnd} line(s) end with a comma — that causes stuttering. End with nothing, a period or an ellipsis.`, `${commaEnd} سطر ينتهي بفاصلة — يسبب تلعثماً. اختم بلا شيء أو بنقطة أو بنقاط.`);
  if (capsHits > 3 * Math.max(1, sections.length)) add('warn', 'caps', `${capsHits} ALL-CAPS words — keep 1–3 per section or the loudness flattens.`, `${capsHits} كلمة بأحرف كبيرة — أبقِ ١–٣ لكل قسم وإلا تسطحت الجهارة.`);
  if (arabiziLines) add('warn', 'arabizi', `${arabiziLines} line(s) in Arabizi (e.g. “3nek”) — the engine splits them into English phonemes. Write Arabic in Arabic script.`, `${arabiziLines} سطر بالعربيزي (مثل 3nek) — يفككها المحرك إلى فونيمات إنجليزية. اكتب العربية بالخط العربي.`);
  if (mixedLines) add('info', 'mixed', `${mixedLines} line(s) mix Arabic and Latin script — keep each language in its own section.`, `${mixedLines} سطر يمزج العربية واللاتينية — افصل كل لغة في قسم مستقل.`);
}

function buildTimeline(sections) {
  const items = sections.map((s) => {
    const isBreak = BREAK_RE.test(s.tag || '');
    const units = Math.max(s.lines.length, isBreak ? 2 : 0.5);
    return { name: s.name, tag: s.tag, lines: s.lines.length, words: s.lines.reduce((n, l) => n + wordsOf(l).length, 0), isBreak, units, startPct: 0, widthPct: 0 };
  });
  const totalUnits = Math.max(1, items.reduce((n, x) => n + x.units, 0));
  let offset = 0;
  for (const item of items) {
    item.startPct = offset / totalUnits;
    item.widthPct = item.units / totalUnits;
    offset += item.units;
  }
  return items;
}

export function analyzeLyrics(text, ctx = {}) {
  const src = text || '';
  const findings = [];
  const add = (level, id, en, ar, line) => findings.push({ level, id, msg: { en, ar }, line });
  const rawLines = src.split(/\r?\n/);
  const sections = parseSections(src);
  const sung = rawLines.map((l, i) => ({ l: l.trim(), i })).filter((x) => x.l && !isTag(x.l));
  const wordCount = sung.reduce((s, x) => s + wordsOf(x.l).length, 0);
  const chars = src.length;
  const mode = ctx.mode || 'standard';
  const [wMin, wMax] = mode === 'hiphop' ? [LIMITS.hiphopMin, LIMITS.hiphopMax] : [LIMITS.wordsMin, LIMITS.wordsMax];

  const metrics = { chars, words: wordCount, lines: sung.length, sections: sections.length };

  if (!src.trim()) {
    add('info', 'empty', 'Paste or write lyrics — each section opens with a compound English tag.', 'الصق أو اكتب الكلمات — يبدأ كل قسم بوسم إنجليزي مركب.');
    return { metrics, findings, sections, score: 0, timeline: [] };
  }

  if (ctx.instrumental) {
    if (sung.length) add('warn', 'inst-lyrics', 'Instrumental is On — sung lines will be ignored or leak in. Keep only structure tags.', 'وضع Instrumental مفعّل — الأسطر المغناة ستُهمل أو تتسرب. أبقِ وسوم الهيكل فقط.');
  } else {
    // Budget
    if (chars > LIMITS.lyricsMax) add('error', 'chars', `${chars} characters — the Lyrics Box caps at 5,000.`, `${chars} حرفاً — صندوق الكلمات محدود بـ ٥٬٠٠٠ حرف.`);
    if (wordCount < wMin) add('warn', 'words-low', `${wordCount} sung words — target ${wMin}–${wMax} for a full song (3:30–5:00).`, `${wordCount} كلمة مغناة — المستهدف ${wMin}–${wMax} لأغنية كاملة (3:30–5:00).`);
    else if (wordCount > wMax) add('warn', 'words-high', `${wordCount} sung words — above ${wMax}; dense text causes vocal rushing.`, `${wordCount} كلمة — فوق ${wMax}؛ النص الكثيف يسبب تسرّع الغناء.`);
    else add('pass', 'words-ok', `${wordCount} sung words — inside the ${wMin}–${wMax} budget.`, `${wordCount} كلمة — داخل ميزانية ${wMin}–${wMax}.`);
  }

  // Tags
  let prevTagLine = -5;
  let stacked = 0;
  rawLines.forEach((raw, i) => {
    const line = raw.trim();
    if (!isTag(line)) return;
    const inner = line.slice(1, -1).trim();
    const cues = inner.split('|').map((s) => s.trim()).filter(Boolean);
    // Budget applies to the cues after the section name: [Section | cue | cue] or [Section - cue, cue].
    let cueParts = cues.slice(1);
    if (cues.length === 1 && /\s[-–]\s/.test(inner)) cueParts = inner.split(/\s[-–]\s/).slice(1).join(',').split(',').map((s) => s.trim()).filter(Boolean);
    const words = cueParts.join(' ').replace(/[|,\-–&]/g, ' ').split(/\s+/).filter(Boolean).length;
    if (/[\u0600-\u06FF]/.test(inner)) add('warn', 'tag-ar', `Line ${i + 1}: write meta-tags in English only.`, `السطر ${i + 1}: اكتب وسوم الميتا بالإنجليزية فقط.`, i);
    if (cueParts.length > 3 || words >= 10) add('warn', 'tag-budget', `Line ${i + 1}: tag exceeds the budget (max 3 cues, under 10 words).`, `السطر ${i + 1}: الوسم يتجاوز الميزانية (٣ مؤشرات وأقل من ١٠ كلمات).`, i);
    if (/\d+\s*bar|beat switch|\b(x|×)\s*\d|\d\s*(x|×)\b/i.test(inner)) add('warn', 'tag-quant', `Line ${i + 1}: invented quantitative tags ([2 Bar Rest], [Beat Switch 2]) are ignored by the parser.`, `السطر ${i + 1}: الوسوم الكمية المخترعة ([2 Bar Rest]) يهملها المحلل.`, i);
    if (/repeat/i.test(inner)) add('error', 'tag-repeat', `Line ${i + 1}: never use [Repeat Chorus] — write the chorus out in full each time.`, `السطر ${i + 1}: لا تستخدم [Repeat Chorus] — اكتب اللازمة كاملة في كل مرة.`, i);
    if (i === prevTagLine + 1) stacked++;
    if (i > 0 && rawLines[i - 1].trim() && !isTag(rawLines[i - 1].trim())) add('info', 'tag-blank', `Line ${i + 1}: leave a blank line before each section header.`, `السطر ${i + 1}: اترك سطراً فارغاً قبل كل وسم قسم.`, i);
    prevTagLine = i;
  });
  if (stacked) add('warn', 'tag-stack', 'Avoid stacking single tags on consecutive lines — merge them into one compound header.', 'تجنب رص الوسوم المنفردة على أسطر متعاقبة — ادمجها في وسم مركب واحد.');
  const tagCount = rawLines.filter((l) => isTag(l.trim())).length;
  if (!tagCount && sung.length) add('warn', 'no-tags', 'No section tags — the engine may run straight through section breaks.', 'لا توجد وسوم أقسام — قد يعبر المحرك فوق فواصل الأقسام.');

  lintSungLines(sung, sections, add);

  // Tashkeel balance
  const letters = (src.match(AR_LETTER) || []).length;
  if (letters > 40) {
    const harakat = (src.match(AR_HARAKAT) || []).length;
    const selective = (src.match(AR_SELECTIVE) || []).length;
    const ratio = harakat / letters;
    if (ratio > 0.3) add('warn', 'tashkeel-full', `Full tashkeel detected (${Math.round(ratio * 100)}%) — it pushes delivery toward schoolbook Fusha. Use selective sukun + shadda only.`, `تشكيل كامل (${Math.round(ratio * 100)}٪) — يدفع الأداء نحو الفصحى المدرسية. استخدم السكون والشدة انتقائياً فقط.`);
    else if (selective > 0) add('pass', 'tashkeel-ok', 'Selective tashkeel (sukun/shadda) — keeps the colloquial delivery.', 'تشكيل انتقائي (سكون وشدة) — يحفظ الأداء العامي.');
    else add('info', 'tashkeel-none', 'Consider sukun on colloquial consonants (أُدّامْ، مَتْسِبْنيش) and shadda where it sets the meter.', 'جرّب السكون على السواكن العامية (أُدّامْ، مَتْسِبْنيش) والشدة حيث تضبط الوزن.');
  }

  // Ending
  const tags = rawLines.map((l) => l.trim()).filter(isTag);
  const last = tags[tags.length - 1] || '';
  if (!/^\[\s*end\s*\]$/i.test(last)) add('warn', 'end', 'Close with an [Outro …] section followed by [End] to prevent abrupt cut-offs.', 'اختم بقسم [Outro …] متبوعاً بـ [End] لمنع البتر المفاجئ.');
  else add('pass', 'end-ok', '[End] lock present.', 'وسم القفل [End] موجود.');
  if (/\(silence\)|\[fade out\]\s*\[end\]/i.test(src)) add('warn', 'end-stack', 'Stacking [Fade Out] [End] (Silence) may make the singer pronounce “Silence”.', 'تكديس [Fade Out] [End] (Silence) قد يدفع المغني لنطق كلمة Silence.');

  // Instrumental break position + emptiness
  const timeline = buildTimeline(sections);
  const brk = timeline.find((t) => t.isBreak);
  if (brk) {
    if (brk.startPct > 0.75) add('warn', 'break-late', `Instrumental break starts at ~${Math.round(brk.startPct * 100)}% — place it before 75% so the final chorus returns at full height.`, `الفاصل الموسيقي يبدأ عند ~${Math.round(brk.startPct * 100)}٪ — ضعه قبل ٧٥٪ لتعود اللازمة الأخيرة بكامل ذروتها.`);
    else add('pass', 'break-ok', `Instrumental break at ~${Math.round(brk.startPct * 100)}% — before the 75% mark.`, `الفاصل الموسيقي عند ~${Math.round(brk.startPct * 100)}٪ — قبل علامة ٧٥٪.`);
    if (brk.lines) add('warn', 'break-lines', 'Leave the lines under the instrumental break completely empty.', 'اترك الأسطر تحت وسم الفاصل الموسيقي فارغة تماماً.');
  }

  // Chorus repetition & one-line domination
  const counts = {};
  sung.forEach(({ l }) => { const k = l.replace(/[.,!?؟،…~]/g, '').trim(); counts[k] = (counts[k] || 0) + 1; });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  if (top && sung.length > 8 && top[1] / sung.length > 0.35) add('warn', 'one-line', `One line makes up ${Math.round((top[1] / sung.length) * 100)}% of the song — this has caused render refusals.`, `سطر واحد يشكل ${Math.round((top[1] / sung.length) * 100)}٪ من الأغنية — رُصد تسببه في رفض التصيير.`);
  const choruses = sections.filter((s) => /chorus|hook|refrain/i.test(s.name));
  const emptyChorus = choruses.filter((s) => !s.lines.length && !ctx.instrumental);
  if (emptyChorus.length) add('error', 'chorus-empty', `${emptyChorus.length} chorus header(s) with no lyrics under them — write the chorus out in full every time.`, `${emptyChorus.length} وسم لازمة بلا كلمات تحته — اكتب اللازمة كاملة في كل مرة.`);

  // Ballad line length
  if (mode === 'ballad') {
    const long = sung.filter(({ l }) => wordsOf(l).length > 6).length;
    if (long) add('info', 'ballad-len', `${long} line(s) exceed 6 words — ballad lines breathe best at 4–6 words.`, `${long} سطر يتجاوز ٦ كلمات — سطر البالاد يتنفس أفضل بين ٤–٦ كلمات.`);
  }

  // Verse symmetry
  const verses = sections.filter((s) => /verse/i.test(s.name));
  if (verses.length >= 2) {
    const [a, b] = verses;
    const n = Math.min(a.lines.length, b.lines.length);
    let off = 0;
    for (let k = 0; k < n; k++) if (Math.abs(estimateSyllables(a.lines[k]) - estimateSyllables(b.lines[k])) > 2) off++;
    if (off) add('info', 'symmetry', `${off} mirrored line(s) between the first two verses differ by more than ±2 syllables (estimate).`, `${off} سطر متناظر بين المقطعين الأولين يختلف بأكثر من ±٢ مقطع (تقدير).`);
    else if (n) add('pass', 'symmetry-ok', 'Mirrored verse lines stay within ±2 syllables (estimate).', 'الأسطر المتناظرة ضمن ±٢ مقطع (تقدير).');
  }

  // Duet blocks
  if (ctx.duet) {
    const voiceTags = tags.filter((t) => /lead vocal|harmony vocal|voice [ab12]|duet vocals|male vocal|female vocal/i.test(t));
    if (!voiceTags.length) add('warn', 'duet-tags', 'Duet: tag lyric blocks with [Lead Vocal], [Harmony Vocal] and [Duet Vocals] at natural phrase boundaries.', 'ثنائي: خصص الكتل بوسوم [Lead Vocal] و[Harmony Vocal] و[Duet Vocals] عند حدود الجمل.');
    let prev = '';
    let dup = 0;
    voiceTags.forEach((t) => { const k = t.toLowerCase(); if (k === prev) dup++; prev = k; });
    if (dup) add('info', 'duet-dup', 'Same singer tag repeated back-to-back — tag only when the singer changes.', 'وسم المغني نفسه مكرر متتالياً — ضع الوسم فقط عند تغيّر المغني.');
  }

  const weights = { error: 15, warn: 6, info: 2, pass: 0 };
  const score = Math.max(0, Math.min(100, 100 - findings.reduce((s, f) => s + weights[f.level], 0)));
  return { metrics, findings, sections, score, timeline };
}

// Fixers -------------------------------------------------------------------
export function stripLineEndCommas(text) {
  return text.split('\n').map((l) => (isTag(l.trim()) ? l : l.replace(/[,،]\s*$/, ''))).join('\n');
}

export function ensureEnd(text) {
  const t = text.replace(/\s+$/, '');
  if (/\[\s*end\s*\]\s*$/i.test(t)) return t + '\n';
  return `${t}\n\n[End]\n`;
}

export function stripFullTashkeel(text) {
  // keep shadda (0651) and sukun (0652), drop the rest of the harakat
  return text.replace(/[\u064B-\u0650]/g, '');
}

export function collapseArabicStretch(text) {
  return (text || '').split('\n').map((l) => (isTag(l.trim()) ? l : l.replace(/([اأإآويى])\1{2,}/gu, '$1'))).join('\n');
}
