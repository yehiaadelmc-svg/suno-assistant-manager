// Local-first store (localStorage) with a minimal pub/sub.
import { PLANS, COSTS } from './engine/knowledge.js';

const KEY = 'sam.v1';
const uid = (p = '') => p + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
const nowISO = () => new Date().toISOString();

export function newSong(partial = {}) {
  const karaoke = Boolean(partial.karaoke);
  const duet = Boolean(partial.duet);
  const voiceAttached = Boolean(partial.voiceAttached);
  const instrumental = Boolean(partial.instrumental) || karaoke;
  const defaultGoal = karaoke ? 'karaoke' : duet ? 'duet' : voiceAttached ? 'voice' : 'final';
  const baseSettings = { goal: defaultGoal, family: 'polished', minutes: 3.5, divergent: false, model: 'v6', variety: 0, maxMode: false, styleInf: 80, weirdness: 25, audioInf: null, duration: '' };
  return {
    id: uid('s_'),
    title: '',
    language: 'ar-eg',
    route: 'general', // general | firewall | regional
    mode: 'standard', // standard | ballad | hiphop
    style: '',
    exclude: '',
    slots: { identity: '', pulse: '', vocal: '', players: '', arc: '', spectral: '' },
    vocalsFirst: false,
    lyrics: '',
    versions: [],
    pipeline: {},
    notes: '',
    sourcePromptId: null,
    createdAt: nowISO(),
    updatedAt: nowISO(),
    ...partial,
    voiceAttached,
    duet,
    karaoke,
    instrumental,
    settings: { ...baseSettings, ...(partial.settings || {}) },
  };
}

const DEMO_LYRICS = `[Short Instrumental Intro | Felt Piano, Solo Cello | Unhurried Rubato Sway]

[Verse 1 | Sparse Felt Piano, Nylon Guitar | Intimate Male Vocal]
كُبّايةْ شاي على الشبّاك
بِرْدِتْ وأنا مِسْتَنّيك
والنور في أوضتك لِسّه
بيقولّي إنّك صاحي

[Pre-Chorus | Gradual Lift | Breathy Rising Delivery]
وأنا ما بقولْش لِحَدّ
إنّي بعدّ الخطاوي

[Chorus | Soft Brush Drums, Unison Violins | Expressive Male Lead]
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
    style: 'Intimate contemporary chamber pop ballad, close warm male baritone, unhurried adagio sway; behind-the-beat fretless bass locking softly with dry rimshot and kick; conversational Egyptian Arabic phrasing, dry close-up verses opening into a soulful belted final chorus; close-miked felt piano, fingerpicked nylon guitar, solo cello, expressive bowed solo violin with fluid portamento slides entering only in the middle break; vocal way up front, open defined low-mids, clear high-end air, crisp transients.',
    exclude: 'darbuka, tabla, riq, oriental percussion, autotune',
    lyrics: DEMO_LYRICS,
    settings: { goal: 'final', family: 'polished', minutes: 3.5, divergent: false, model: 'v6', variety: 0, maxMode: true, styleInf: 85, weirdness: 20, audioInf: null, duration: '4:15' },
    pipeline: { prosody: true, tags: true, style: true },
    notes: 'Demo project — feel free to delete it.',
  });
}

const LEGACY_MKEY = 'sam.mastering';

function defaults() {
  return {
    version: 1,
    settings: { lang: navigator.language?.startsWith('ar') ? 'ar' : 'en', aiKey: '', aiModel: 'gemini-4-hydrogen', handle: '' },
    budget: { plan: 'premier', credits: PLANS.premier.credits, downloads: PLANS.premier.downloads, cycleStart: nowISO().slice(0, 10) },
    ledger: [],
    favorites: [],
    masteringDone: [],
    songs: [demoSong()],
  };
}

let state = load();
const subs = new Set();

function load() {
  try {
    let legacyMastering = null;
    try {
      const lm = localStorage.getItem(LEGACY_MKEY);
      if (lm) { legacyMastering = JSON.parse(lm); localStorage.removeItem(LEGACY_MKEY); }
    } catch { /* ignore */ }
    const raw = localStorage.getItem(KEY);
    const base = defaults();
    if (!raw) {
      if (Array.isArray(legacyMastering)) base.masteringDone = legacyMastering;
      return base;
    }
    const parsed = JSON.parse(raw);
    const merged = { ...base, ...parsed, settings: { ...base.settings, ...parsed.settings }, budget: { ...base.budget, ...parsed.budget } };
    if (!Array.isArray(parsed.masteringDone) && Array.isArray(legacyMastering)) merged.masteringDone = legacyMastering;
    return merged;
  } catch {
    return defaults();
  }
}

let saveTimer = null;
function writeNow() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('save failed', e); }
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
  copy.settings.aiKey = '';
  return copy;
}

export function importAll(data) {
  if (!data || !Array.isArray(data.songs)) throw new Error('Invalid backup file');
  const keepKey = state.settings.aiKey;
  const base = defaults();
  state = { ...base, ...data, settings: { ...base.settings, ...data.settings, aiKey: keepKey }, budget: { ...base.budget, ...data.budget } };
  emit('all');
}

export function resetAll() {
  try { localStorage.removeItem(LEGACY_MKEY); } catch { /* ignore */ }
  state = defaults();
  emit('all');
}

// Counts manually ticked steps in the 10-step production pipeline.
export function songProgress(song) {
  const done = Object.values(song.pipeline || {}).filter(Boolean).length;
  return { done, total: 10, pct: Math.round((done / 10) * 100) };
}
