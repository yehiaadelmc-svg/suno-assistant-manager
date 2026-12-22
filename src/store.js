// Local-first store (localStorage) with a minimal pub/sub.
import { PLANS, COSTS } from './engine/knowledge.js';
import { scrubForbiddenStyle } from './engine/styleLint.js';
import {
  DEFAULT_PALETTE, GENRE_PRESETS, GUITAR_KINDS, GUITAR_STYLES,
  STRING_SECTIONS, STRING_STYLES, PLAYER_PLACEMENTS, applyPaletteToSong,
} from './engine/palettes.js';
import {
  DEFAULT_BLUEPRINT, COMPLEXITY_TIERS, SETTINGS_MATRIX, dialectIdForLang,
} from './engine/taxonomy.js';

const KEY = 'sam.v1';
const uid = (p = '') => p + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
const nowISO = () => new Date().toISOString();

const VALID_LANGS = new Set(['ar-eg', 'ar-kw', 'ar-kh', 'ar']);
export function normalizeLanguage(raw) {
  const s = String(raw ?? 'ar-eg').trim();
  if (VALID_LANGS.has(s)) return s;
  if (s === 'ar-gulf') return 'ar-kh';
  return 'ar';
}

export function newSong(partial = {}) {
  const { applyPalette = false, ...rest } = partial;
  const karaoke = Boolean(rest.karaoke);
  const duet = Boolean(rest.duet);
  const voiceAttached = Boolean(rest.voiceAttached);
  const instrumental = Boolean(rest.instrumental) || karaoke;
  const language = normalizeLanguage(rest.language ?? 'ar-eg');
  const defaultGoal = karaoke ? 'karaoke' : duet ? 'duet' : voiceAttached ? 'voice' : 'final';
  const defaultScenario = karaoke ? 'S9_MINUS_ONE' : voiceAttached ? 'S8_VOICE_CLONE' : 'S1_TEXT_BLUEPRINT';
  const baseSettings = {
    scenario: defaultScenario,
    goal: defaultGoal,
    family: 'polished',
    minutes: 3.5,
    divergent: false,
    model: 'v6',
    variety: 0,
    maxMode: false,
    styleInf: 80,
    weirdness: 25,
    audioInf: null,
    duration: '',
  };
  const baseBlueprint = {
    ...DEFAULT_BLUEPRINT,
    dialectCtx: dialectIdForLang(language, instrumental),
    goal: karaoke ? 'Pure -1 Backing Track (Minus-One)' : instrumental ? 'Instrumental' : 'Song',
    vocalType: instrumental ? 'no_vocals' : voiceAttached ? 'saved_voice_clone' : duet ? 'two_voice_duet' : 'solo_lead',
  };
  const song = {
    id: uid('s_'),
    title: '',
    language: 'ar-eg',
    route: 'general', // general | firewall | regional
    mode: 'standard', // standard | ballad | hiphop
    style: '',
    exclude: '',
    slots: { identity: '', pulse: '', vocal: '', players: '', arc: '', spectral: '' },
    palette: { ...DEFAULT_PALETTE },
    blueprint: { ...baseBlueprint },
    vocalsFirst: false,
    lyrics: '',
    versions: [],
    pipeline: {},
    notes: '',
    sourcePromptId: null,
    createdAt: nowISO(),
    updatedAt: nowISO(),
    ...rest,
    language,
    palette: { ...DEFAULT_PALETTE, ...(rest.palette || {}) },
    blueprint: { ...baseBlueprint, ...(rest.blueprint || {}) },
    voiceAttached,
    duet,
    karaoke,
    instrumental,
    settings: { ...baseSettings, ...(rest.settings || {}) },
  };
  if (applyPalette && !song.style) {
    const built = applyPaletteToSong(song, song.palette);
    song.style = built.style;
    song.exclude = built.exclude;
    song.slots = built.slots;
    song.route = built.route;
    song.settings.family = built.family;
    song.pipeline = { ...song.pipeline, style: true };
  }
  return song;
}

const DEMO_LYRICS = `[Short Instrumental Intro | Felt Piano, Solo Cello | Unhurried Rubato Sway]

[Verse 1 | Sparse Felt Piano, Nylon Guitar | Intimate Close Vocal]
كُبّايةْ شاي على الشبّاك
بِرْدِتْ وأنا مِسْتَنّيك
والنور في أوضتك لِسّه
بيقولّي إنّك صاحي

[Pre-Chorus | Gradual Lift | Breathy Rising Delivery]
وأنا ما بقولْش لِحَدّ
إنّي بعدّ الخطاوي

[Chorus | Soft Brush Drums, Unison Violins | Expressive Belted Lead]
قَرَّبْ... ولو خطوة
خلّي المسافة تهدى
أنا مِشْ عايز وعود
عايزك تيجي وبس

[Verse 2 | Walking Bass Enters | Conversational Delivery]
بَطَّلت أكتب رسايل
وأمسحها قبل ما تروح
ضحكتك في الصورة دي
لسه بتعرف تصالحني

[Instrumental Break | Solo Violin | Portamento Slides]

[Final Chorus | Full Band | Belted Stacked Harmonies]
قَرَّبْ... ولو خطوة
خلّي المسافة تهدى
أنا مِشْ عايز وعود
عايزك تيجي وبس (تيجي وبس)

[Outro | Solo Felt Piano, Fading Cello | Intimate Whispered Cadence]
عايزك تيجي وبس...

[End]
`;

function demoSong() {
  return newSong({
    title: 'قرّب · Demo',
    language: 'ar-eg',
    route: 'firewall',
    mode: 'ballad',
    style: 'Intimate contemporary chamber pop ballad, close warm expressive lead vocal, unhurried adagio sway; behind-the-beat fretless bass locking softly with dry rimshot and kick; conversational Egyptian Arabic phrasing, dry close-up verses opening into a soulful belted final chorus; close-miked felt piano, fingerpicked nylon guitar, solo cello, expressive bowed solo violin with fluid portamento slides entering only in the middle break; vocal way up front, open defined low-mids, clear high-end air, crisp transients.',
    exclude: 'darbuka, tabla, riq, oriental percussion, autotune',
    palette: {
      genre: 'ar-west-ballad',
      guitarKind: 'nylon',
      guitarStyle: 'fingerpicked',
      guitarWhere: 'bed',
      stringSection: 'solo-violin-east',
      stringStyle: 'portamento',
      stringWhere: 'break-solo',
    },
    lyrics: DEMO_LYRICS,
    settings: { goal: 'final', family: 'polished', minutes: 3.5, divergent: false, model: 'v6', variety: 0, maxMode: true, styleInf: 85, weirdness: 20, audioInf: null, duration: '4:15' },
    pipeline: { prosody: true, tags: true, style: true },
    notes: 'Demo project — feel free to delete it.',
  });
}

const LEGACY_MKEY = 'sam.mastering';
const AI_PERSIST_KEY = 'sam.aiKey';
const AI_SESSION_KEY = 'sam.aiKey.session';
const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const VALID_ROUTES = new Set(['general', 'firewall', 'regional']);
const VALID_MODES = new Set(['standard', 'ballad', 'hiphop']);
const VALID_VERDICTS = new Set(['pending', 'keep', 'fix', 'discard']);
const VALID_LEDGER_KINDS = new Set(['press', 'press-max', 'custom', 'download', 'other']);
const VALID_PLANS = new Set(['free', 'pro', 'premier']);
const VALID_GENRES = new Set(['', ...GENRE_PRESETS.map((g) => g.id)]);
const VALID_GUITAR_KINDS = new Set(GUITAR_KINDS.map((g) => g.id));
const VALID_GUITAR_STYLES = new Set(GUITAR_STYLES.map((g) => g.id));
const VALID_STRING_SECTIONS = new Set(STRING_SECTIONS.map((s) => s.id));
const VALID_STRING_STYLES = new Set(STRING_STYLES.map((s) => s.id));
const VALID_PLACEMENTS = new Set(PLAYER_PLACEMENTS.map((p) => p.id));
const VALID_TIERS = new Set(COMPLEXITY_TIERS.map((t) => t.id));
const VALID_SCENARIOS = new Set(SETTINGS_MATRIX.map((s) => s.id));

const pickEnum = (val, allowed, fallback) => (allowed.has(val) ? val : fallback);
const finiteNum = (val, fallback) => { const n = Number(val); return Number.isFinite(n) ? n : fallback; };
const strArr = (val, cap = 12) => (Array.isArray(val) ? val.slice(0, cap).map((x) => String(x ?? '').slice(0, 96)).filter(Boolean) : []);

function sanitizeBlueprint(rbp, language, instrumental) {
  if (!rbp || typeof rbp !== 'object') return undefined;
  return {
    tier: pickEnum(rbp.tier, VALID_TIERS, DEFAULT_BLUEPRINT.tier),
    coreId: SAFE_ID_RE.test(String(rbp.coreId ?? '')) ? String(rbp.coreId) : '',
    genre: String(rbp.genre ?? DEFAULT_BLUEPRINT.genre).slice(0, 64),
    subgenre: String(rbp.subgenre ?? DEFAULT_BLUEPRINT.subgenre).slice(0, 80),
    dialectCtx: SAFE_ID_RE.test(String(rbp.dialectCtx ?? '')) ? String(rbp.dialectCtx) : dialectIdForLang(language, instrumental),
    moods: strArr(rbp.moods, 6),
    pulse: SAFE_ID_RE.test(String(rbp.pulse ?? '')) ? String(rbp.pulse) : DEFAULT_BLUEPRINT.pulse,
    energy: Math.min(10, Math.max(1, Math.round(finiteNum(rbp.energy, 5)))),
    goal: String(rbp.goal ?? DEFAULT_BLUEPRINT.goal).slice(0, 64),
    structure: SAFE_ID_RE.test(String(rbp.structure ?? '')) ? String(rbp.structure) : DEFAULT_BLUEPRINT.structure,
    eraNotes: String(rbp.eraNotes ?? '').slice(0, 220),
    instruments: strArr(rbp.instruments, 12),
    productionStyle: String(rbp.productionStyle ?? DEFAULT_BLUEPRINT.productionStyle).slice(0, 64),
    mixMaster: String(rbp.mixMaster ?? DEFAULT_BLUEPRINT.mixMaster).slice(0, 64),
    mixProfile: SAFE_ID_RE.test(String(rbp.mixProfile ?? '')) ? String(rbp.mixProfile) : DEFAULT_BLUEPRINT.mixProfile,
    drums: strArr(rbp.drums, 6),
    groove: strArr(rbp.groove, 6),
    bass: strArr(rbp.bass, 6),
    keys: strArr(rbp.keys, 6),
    harmony: strArr(rbp.harmony, 6),
    form: strArr(rbp.form, 6),
    earCandy: strArr(rbp.earCandy, 6),
    space: strArr(rbp.space, 6),
    vocalType: SAFE_ID_RE.test(String(rbp.vocalType ?? '')) ? String(rbp.vocalType) : DEFAULT_BLUEPRINT.vocalType,
    vocalChars: strArr(rbp.vocalChars, 2),
    vocalEffects: strArr(rbp.vocalEffects, 6),
    customTags: String(rbp.customTags ?? '').slice(0, 220),
  };
}

function loadStoredAiKey() {
  try {
    const sKey = sessionStorage.getItem(AI_SESSION_KEY);
    if (sKey) return { key: sKey, remember: false };
  } catch { /* ignore */ }
  try {
    const pKey = localStorage.getItem(AI_PERSIST_KEY);
    if (pKey) return { key: pKey, remember: true };
  } catch { /* ignore */ }
  return { key: '', remember: false };
}

let aiKeyMem = '';

export const getAiKey = () => aiKeyMem;

export function setAiKey(nextKey, remember = state.settings.rememberKey) {
  aiKeyMem = String(nextKey ?? '').trim();
  const rem = Boolean(remember);
  state.settings = { ...state.settings, rememberKey: rem };
  try {
    if (!aiKeyMem) {
      sessionStorage.removeItem(AI_SESSION_KEY);
      localStorage.removeItem(AI_PERSIST_KEY);
    } else if (rem) {
      localStorage.setItem(AI_PERSIST_KEY, aiKeyMem);
      sessionStorage.removeItem(AI_SESSION_KEY);
    } else {
      sessionStorage.setItem(AI_SESSION_KEY, aiKeyMem);
      localStorage.removeItem(AI_PERSIST_KEY);
    }
  } catch { /* storage unavailable */ }
  emit('settings');
}

function defaults() {
  return {
    version: 1,
    schemaRev: 3,
    settings: { lang: navigator.language?.startsWith('ar') ? 'ar' : 'en', rememberKey: false, aiModel: 'gemini-4-hydrogen', handle: '' },
    budget: { plan: 'premier', credits: PLANS.premier.credits, downloads: PLANS.premier.downloads, cycleStart: nowISO().slice(0, 10) },
    ledger: [],
    favorites: [],
    masteringDone: [],
    songs: [demoSong()],
  };
}

function sanitizeState(rawObj, base = defaults()) {
  const songIdMap = new Map();
  const verIdMap = new Map();
  const mapId = (raw, prefix, map) => {
    const s = String(raw ?? '');
    if (SAFE_ID_RE.test(s)) { map.set(s, s); return s; }
    const fresh = uid(prefix);
    if (s) map.set(s, fresh);
    return fresh;
  };

  const songs = Array.isArray(rawObj.songs) ? rawObj.songs.filter((x) => x && typeof x === 'object').map((rawSong) => {
    const id = mapId(rawSong.id, 's_', songIdMap);
    const rp = rawSong.palette && typeof rawSong.palette === 'object' ? rawSong.palette : {};
    const mappedGenre = rp.genre === 'latin-flamenco' ? 'flamenco-bolero' : rp.genre;
    const normLang = normalizeLanguage(rawSong.language);
    const isInst = Boolean(rawSong.instrumental || rawSong.karaoke);
    const clean = newSong({
      ...rawSong,
      applyPalette: false,
      id,
      title: String(rawSong.title ?? ''),
      language: normLang,
      route: pickEnum(rawSong.route, VALID_ROUTES, 'general'),
      mode: pickEnum(rawSong.mode, VALID_MODES, 'standard'),
      style: String(rawSong.style ?? ''),
      exclude: String(rawSong.exclude ?? ''),
      lyrics: String(rawSong.lyrics ?? ''),
      notes: String(rawSong.notes ?? ''),
      sourcePromptId: rawSong.sourcePromptId ? String(rawSong.sourcePromptId).slice(0, 16) : null,
      createdAt: String(rawSong.createdAt || nowISO()),
      updatedAt: String(rawSong.updatedAt || nowISO()),
      pipeline: rawSong.pipeline && typeof rawSong.pipeline === 'object'
        ? Object.fromEntries(Object.entries(rawSong.pipeline).filter(([k]) => SAFE_ID_RE.test(k)).map(([k, v]) => [k, Boolean(v)]))
        : {},
      slots: rawSong.slots && typeof rawSong.slots === 'object'
        ? Object.fromEntries(['identity', 'pulse', 'vocal', 'players', 'arc', 'spectral'].map((k) => [k, String(rawSong.slots[k] ?? '')]))
        : { identity: '', pulse: '', vocal: '', players: '', arc: '', spectral: '' },
      palette: {
        genre: pickEnum(mappedGenre, VALID_GENRES, DEFAULT_PALETTE.genre),
        guitarKind: pickEnum(rp.guitarKind, VALID_GUITAR_KINDS, DEFAULT_PALETTE.guitarKind),
        guitarStyle: pickEnum(rp.guitarStyle, VALID_GUITAR_STYLES, DEFAULT_PALETTE.guitarStyle),
        guitarWhere: pickEnum(rp.guitarWhere, VALID_PLACEMENTS, DEFAULT_PALETTE.guitarWhere),
        stringSection: pickEnum(rp.stringSection, VALID_STRING_SECTIONS, DEFAULT_PALETTE.stringSection),
        stringStyle: pickEnum(rp.stringStyle, VALID_STRING_STYLES, DEFAULT_PALETTE.stringStyle),
        stringWhere: pickEnum(rp.stringWhere, VALID_PLACEMENTS, DEFAULT_PALETTE.stringWhere),
      },
      blueprint: sanitizeBlueprint(rawSong.blueprint, normLang, isInst),
      settings: rawSong.settings && typeof rawSong.settings === 'object' ? {
        scenario: pickEnum(rawSong.settings.scenario, VALID_SCENARIOS, rawSong.karaoke ? 'S9_MINUS_ONE' : rawSong.voiceAttached ? 'S8_VOICE_CLONE' : 'S1_TEXT_BLUEPRINT'),
        goal: String(rawSong.settings.goal ?? 'final').slice(0, 24),
        family: String(rawSong.settings.family ?? 'polished').slice(0, 24),
        minutes: Math.min(10, Math.max(0.5, finiteNum(rawSong.settings.minutes, 3.5))),
        divergent: Boolean(rawSong.settings.divergent),
        model: String(rawSong.settings.model ?? 'v6').slice(0, 24),
        variety: Math.min(4, Math.max(0, Math.round(finiteNum(rawSong.settings.variety, 0)))),
        maxMode: Boolean(rawSong.settings.maxMode),
        styleInf: Math.min(100, Math.max(0, finiteNum(rawSong.settings.styleInf, 80))),
        weirdness: Math.min(100, Math.max(0, finiteNum(rawSong.settings.weirdness, 25))),
        audioInf: rawSong.settings.audioInf == null ? null : Math.min(100, Math.max(0, finiteNum(rawSong.settings.audioInf, 60))),
        duration: String(rawSong.settings.duration ?? '').slice(0, 12),
      } : undefined,
      versions: [],
    });
    clean.versions = Array.isArray(rawSong.versions) ? rawSong.versions.filter((v) => v && typeof v === 'object').map((rv) => {
      const vid = mapId(rv.id, 'v_', verIdMap);
      const snap = rv.snapshot && typeof rv.snapshot === 'object' ? {
        model: String(rv.snapshot.model ?? clean.settings.model).slice(0, 24),
        maxMode: Boolean(rv.snapshot.maxMode),
        styleInf: rv.snapshot.styleInf == null ? null : Math.min(100, Math.max(0, finiteNum(rv.snapshot.styleInf, 80))),
        weirdness: rv.snapshot.weirdness == null ? null : Math.min(100, Math.max(0, finiteNum(rv.snapshot.weirdness, 25))),
        audioInf: rv.snapshot.audioInf == null ? null : Math.min(100, Math.max(0, finiteNum(rv.snapshot.audioInf, 60))),
      } : {};
      return {
        id: vid,
        createdAt: String(rv.createdAt || nowISO()),
        sunoId: SAFE_ID_RE.test(String(rv.sunoId ?? '')) ? String(rv.sunoId) : '',
        label: String(rv.label ?? '').slice(0, 40),
        model: String(rv.model ?? clean.settings.model).slice(0, 24),
        maxMode: Boolean(rv.maxMode),
        snapshot: snap,
        rating: Math.min(5, Math.max(0, Math.round(finiteNum(rv.rating, 0)))),
        verdict: pickEnum(rv.verdict, VALID_VERDICTS, 'pending'),
        symptom: SAFE_ID_RE.test(String(rv.symptom ?? '')) ? String(rv.symptom) : '',
        notes: String(rv.notes ?? ''),
      };
    }) : [];
    return clean;
  }) : base.songs;

  const ledger = Array.isArray(rawObj.ledger) ? rawObj.ledger.filter((l) => l && typeof l === 'object').map((rl) => ({
    id: SAFE_ID_RE.test(String(rl.id ?? '')) ? String(rl.id) : uid('l_'),
    date: String(rl.date || nowISO()),
    songId: rl.songId ? (songIdMap.get(String(rl.songId)) || (SAFE_ID_RE.test(String(rl.songId)) ? String(rl.songId) : '')) : undefined,
    versionId: rl.versionId ? (verIdMap.get(String(versionIdOf(rl))) || (SAFE_ID_RE.test(String(rl.versionId)) ? String(rl.versionId) : '')) : undefined,
    kind: pickEnum(rl.kind, VALID_LEDGER_KINDS, 'other'),
    credits: Math.max(0, finiteNum(rl.credits, 0)),
    note: String(rl.note ?? '').slice(0, 120),
  })) : [];

  const favorites = Array.isArray(rawObj.favorites) ? rawObj.favorites.map(String).filter((f) => /^[AB]\d{3}$/.test(f)) : [];
  const masteringDone = Array.isArray(rawObj.masteringDone) ? [...new Set(rawObj.masteringDone.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < 32))] : [];
  const rawSet = rawObj.settings && typeof rawObj.settings === 'object' ? rawObj.settings : {};
  const rawBud = rawObj.budget && typeof rawObj.budget === 'object' ? rawObj.budget : {};
  const plan = pickEnum(rawBud.plan, VALID_PLANS, base.budget.plan);

  return {
    version: 1,
    schemaRev: 3,
    settings: {
      lang: rawSet.lang === 'ar' ? 'ar' : rawSet.lang === 'en' ? 'en' : base.settings.lang,
      rememberKey: Boolean(rawSet.rememberKey ?? base.settings.rememberKey),
      aiModel: SAFE_ID_RE.test(String(rawSet.aiModel ?? '')) || /^[a-z0-9.-]{3,48}$/i.test(String(rawSet.aiModel ?? '')) ? String(rawSet.aiModel) : base.settings.aiModel,
      handle: String(rawSet.handle ?? '').slice(0, 80),
    },
    budget: {
      plan,
      credits: Math.max(0, finiteNum(rawBud.credits, PLANS[plan].credits)),
      downloads: Math.max(0, finiteNum(rawBud.downloads, PLANS[plan].downloads)),
      cycleStart: /^\d{4}-\d{2}-\d{2}$/.test(String(rawBud.cycleStart ?? '')) ? String(rawBud.cycleStart) : base.budget.cycleStart,
    },
    ledger,
    favorites,
    masteringDone,
    songs,
  };
}

function versionIdOf(rl) { return rl.versionId; }

let state = load();
const subs = new Set();

function load() {
  const storedKey = loadStoredAiKey();
  aiKeyMem = storedKey.key;
  try {
    let legacyMastering = null;
    try {
      const lm = localStorage.getItem(LEGACY_MKEY);
      if (lm) { legacyMastering = JSON.parse(lm); localStorage.removeItem(LEGACY_MKEY); }
    } catch { /* ignore */ }
    const raw = localStorage.getItem(KEY);
    const base = defaults();
    base.settings.rememberKey = storedKey.remember;
    if (!raw) {
      if (Array.isArray(legacyMastering)) base.masteringDone = legacyMastering.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < 32);
      return base;
    }
    const parsed = JSON.parse(raw);
    if (parsed?.settings?.aiKey && !aiKeyMem) {
      aiKeyMem = String(parsed.settings.aiKey).trim();
      try { localStorage.setItem(AI_PERSIST_KEY, aiKeyMem); } catch { /* ignore */ }
      parsed.settings.rememberKey = true;
    }
    if (!Array.isArray(parsed.masteringDone) && Array.isArray(legacyMastering)) parsed.masteringDone = legacyMastering;
    const needsClean = !parsed.schemaRev || parsed.schemaRev < 3;
    const cleanState = sanitizeState(parsed, base);
    if (needsClean) {
      cleanState.songs.forEach((s) => {
        if (s.style) s.style = scrubForbiddenStyle(s.style);
        if (s.slots) Object.keys(s.slots).forEach((k) => { if (s.slots[k]) s.slots[k] = scrubForbiddenStyle(s.slots[k]); });
      });
      try { localStorage.setItem(KEY, JSON.stringify(cleanState)); } catch { /* ignore */ }
    }
    return cleanState;
  } catch {
    return defaults();
  }
}

let saveTimer = null;
function writeNow() {
  const toSave = { ...state, settings: { ...state.settings } };
  delete toSave.settings.aiKey;
  try { localStorage.setItem(KEY, JSON.stringify(toSave)); } catch (e) { console.warn('save failed', e); }
}
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveTimer = null; writeNow(); }, 150);
}
export function flushPersist() {
  if (saveTimer != null) { clearTimeout(saveTimer); saveTimer = null; writeNow(); }
}
if (typeof window !== 'undefined') window.addEventListener('pagehide', flushPersist);

export const getState = () => state;
export const subscribe = (fn) => { subs.add(fn); return () => subs.delete(fn); };
function emit(scope) { persist(); subs.forEach((fn) => fn(state, scope)); }
try { if (!localStorage.getItem(KEY)) persist(); } catch { /* storage unavailable */ }

export function update(mutator, scope = 'all') {
  mutator(state);
  emit(scope);
}

// Songs -------------------------------------------------------------------
export const getSong = (id) => state.songs.find((s) => s.id === id);

export function createSong(partial) {
  const s = newSong(partial);
  state.songs.unshift(s);
  emit('songs');
  return s;
}

export function patchSong(id, patch, scope = 'song') {
  const s = getSong(id);
  if (!s) return;
  Object.assign(s, typeof patch === 'function' ? patch(s) || {} : patch);
  s.updatedAt = nowISO();
  emit(scope);
}

export function deleteSong(id) {
  state.songs = state.songs.filter((s) => s.id !== id);
  state.ledger = state.ledger.filter((l) => l.songId !== id || l.kind === 'download');
  emit('songs');
}

export function duplicateSong(id) {
  const s = getSong(id);
  if (!s) return null;
  const copy = JSON.parse(JSON.stringify(s));
  copy.id = uid('s_');
  copy.title = `${s.title || 'Untitled'} (copy)`;
  copy.versions = [];
  copy.createdAt = copy.updatedAt = nowISO();
  state.songs.unshift(copy);
  emit('songs');
  return copy;
}

// Takes / versions ------------------------------------------------------------
export function addVersion(songId, v) {
  const s = getSong(songId);
  if (!s) return;
  const version = { id: uid('v_'), createdAt: nowISO(), sunoId: '', label: '', model: s.settings.model, maxMode: s.settings.maxMode, snapshot: { ...s.settings }, rating: 0, verdict: 'pending', symptom: '', notes: '', ...v };
  s.versions.unshift(version);
  s.updatedAt = nowISO();
  if (v.charge !== false) {
    state.ledger.unshift({ id: uid('l_'), date: nowISO(), songId, versionId: version.id, kind: version.maxMode ? 'press-max' : 'press', credits: version.maxMode ? COSTS.pressMax : COSTS.press, note: s.title });
  }
  delete version.charge;
  emit('song');
  return version;
}

export function patchVersion(songId, versionId, patch) {
  const s = getSong(songId);
  const v = s?.versions.find((x) => x.id === versionId);
  if (!v) return;
  Object.assign(v, patch);
  s.updatedAt = nowISO();
  emit('song');
}

export function deleteVersion(songId, versionId) {
  const s = getSong(songId);
  if (!s) return;
  s.versions = s.versions.filter((v) => v.id !== versionId);
  state.ledger = state.ledger.filter((l) => l.versionId !== versionId);
  emit('song');
}

// Ledger ----------------------------------------------------------------------
export function addLedger(entry) {
  state.ledger.unshift({ id: uid('l_'), date: nowISO(), ...entry });
  emit('budget');
}
export function removeLedger(id) {
  state.ledger = state.ledger.filter((l) => l.id !== id);
  emit('budget');
}

export function budgetSummary() {
  const since = state.budget.cycleStart ? new Date(state.budget.cycleStart) : new Date(0);
  const entries = state.ledger.filter((l) => new Date(l.date) >= since);
  const spent = entries.filter((l) => l.kind !== 'download').reduce((n, l) => n + (l.credits || 0), 0);
  const dl = entries.filter((l) => l.kind === 'download').length;
  return {
    credits: state.budget.credits,
    downloads: state.budget.downloads,
    spent,
    usedDownloads: dl,
    creditsLeft: Math.max(0, state.budget.credits - spent),
    downloadsLeft: Math.max(0, state.budget.downloads - dl),
    entries,
  };
}

// Favorites ---------------------------------------------------------------------
export function toggleFavorite(promptId) {
  const i = state.favorites.indexOf(promptId);
  if (i >= 0) state.favorites.splice(i, 1); else state.favorites.push(promptId);
  emit('favorites');
}

// Backup ------------------------------------------------------------------------
export function exportAll() {
  const copy = JSON.parse(JSON.stringify(state));
  delete copy.settings.aiKey;
  return copy;
}

export function importAll(data) {
  if (!data || !Array.isArray(data.songs)) throw new Error('Invalid backup file');
  const keepRemember = state.settings.rememberKey;
  const base = defaults();
  base.settings.rememberKey = keepRemember;
  state = sanitizeState(data, base);
  state.settings.rememberKey = keepRemember;
  emit('all');
}

export function resetAll() {
  aiKeyMem = '';
  try { localStorage.removeItem(LEGACY_MKEY); } catch { /* ignore */ }
  try { localStorage.removeItem(AI_PERSIST_KEY); } catch { /* ignore */ }
  try { sessionStorage.removeItem(AI_SESSION_KEY); } catch { /* ignore */ }
  state = defaults();
  emit('all');
}

// Counts manually ticked steps in the 10-step production pipeline.
export function songProgress(song) {
  const done = Object.values(song.pipeline || {}).filter(Boolean).length;
  return { done, total: 10, pct: Math.round((done / 10) * 100) };
}
