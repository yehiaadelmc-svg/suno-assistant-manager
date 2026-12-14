import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal Web Storage & navigator shims for running browser store modules in Node.
function makeStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
    clear: () => { map.clear(); },
  };
}
globalThis.localStorage = makeStorage();
globalThis.sessionStorage = makeStorage();
if (!globalThis.navigator) globalThis.navigator = { language: 'en-US' };

const { analyzeStyle, applyStyleFix, moveNegations, appendSpectral, composeSlots } = await import('../src/engine/styleLint.js');
const { analyzeLyrics, stripLineEndCommas, ensureEnd, stripFullTashkeel } = await import('../src/engine/lyricsLint.js');
const { advise, nextLowLoad, lintSettings } = await import('../src/engine/advisor.js');
const store = await import('../src/store.js');

test('analyzeStyle scores demo song cleanly and flags firewall/negation defects', () => {
  const demo = store.getState().songs[0];
  const ok = analyzeStyle(demo.style, demo.exclude, { route: 'firewall', voiceAttached: false, instrumental: false, karaoke: false });
  assert.ok(ok.score >= 90, `expected demo style score >= 90, got ${ok.score}`);

  const bad = analyzeStyle('Egyptian pop ballad with no drums, [Verse], -14 LUFS, silence at 0:45', 'no autotune', { route: 'firewall' });
  const ids = new Set(bad.findings.map((f) => f.id));
  assert.ok(ids.has('firewall'));
  assert.ok(ids.has('negation'));
  assert.ok(ids.has('brackets'));
  assert.ok(ids.has('dsp'));
  assert.ok(ids.has('timestamps'));
  assert.ok(ids.has('ex-no'));
});

test('moveNegations, appendSpectral, and composeSlots transform briefs deterministically', () => {
  const moved = moveNegations('Warm neo-soul ballad, male baritone, no autotune, without drums; felt piano.', 'lo-fi hiss');
  assert.ok(!/\bno autotune\b/i.test(moved.style));
  assert.match(moved.exclude, /autotune/);
  assert.match(moved.exclude, /drums/);

  const spec = appendSpectral('Warm jazz trio; upright bass');
  assert.match(spec, /clear high-end air/);

  const slots = { identity: 'late-90s neo-soul', pulse: '68 BPM pocket', vocal: 'warm male baritone' };
  assert.match(composeSlots(slots, false), /^Late-90s neo-soul; 68 BPM pocket; warm male baritone\.$/);
  assert.match(composeSlots(slots, true), /^Warm male baritone; late-90s neo-soul; 68 BPM pocket\.$/);
});

test('analyzeLyrics validates compound meta-tags, instrumental break <75%, and selective tashkeel', () => {
  const demo = store.getState().songs[0];
  const res = analyzeLyrics(demo.lyrics, { mode: 'ballad', instrumental: false, duet: false });
  const ids = new Set(res.findings.map((f) => f.id));
  assert.ok(ids.has('tashkeel-ok'));
  assert.ok(ids.has('end-ok'));
  assert.ok(ids.has('break-ok'));
  assert.ok(!ids.has('tag-budget'));

  assert.equal(stripLineEndCommas('سطر أول،\n[Chorus]\nline two,'), 'سطر أول\n[Chorus]\nline two');
  assert.match(ensureEnd('hello'), /\[End\]\n$/);
  assert.equal(stripFullTashkeel('قَرَّبْ كُبَّايَةُ'), 'قرّبْ كبّاية');
});

test('advise routes models, gates, and low-load UTC window', () => {
  const relay = advise({ goal: 'relay', family: 'raw', minutes: 3.5, divergent: false });
  assert.equal(relay.passes, 2);
  assert.equal(relay.cost, 30);

  const open = nextLowLoad(new Date('2026-12-14T08:30:00Z'));
  assert.equal(open.active, true);
  const closed = nextLowLoad(new Date('2026-12-14T14:00:00Z'));
  assert.equal(closed.active, false);

  const badSet = lintSettings({ voiceAttached: true, karaoke: false, settings: { goal: 'final', model: 'v6-mini', variety: 2, duration: '4:99', audioInf: 40, weirdness: 95 } });
  const setIds = new Set(badSet.map((f) => f.id));
  assert.ok(setIds.has('set-mini'));
  assert.ok(setIds.has('set-variety'));
  assert.ok(setIds.has('set-dur-fmt'));
  assert.ok(setIds.has('set-voice-audio'));
  assert.ok(setIds.has('set-weird'));
});

test('store CRUD, take billing, and backup roundtrip preserve songs and omit API key', () => {
  const created = store.createSong({ title: 'Test Track', route: 'firewall' });
  assert.equal(store.getSong(created.id).title, 'Test Track');

  const vA = store.addVersion(created.id, { label: '1A', maxMode: true, charge: true });
  store.addVersion(created.id, { label: '1B', maxMode: true, charge: false });
  assert.equal(store.getSong(created.id).versions.length, 2);
  assert.equal(store.budgetSummary().spent, 20);

  store.update((st) => { st.settings.aiKey = 'AIzaTestSecretKeyShouldNotExport'; st.masteringDone = [0, 2, 5]; }, 'settings');
  const backup = store.exportAll();
  assert.equal(backup.settings.aiKey, '');
  assert.deepEqual(backup.masteringDone, [0, 2, 5]);

  const minusOne = store.newSong({ title: 'Karaoke Bed', karaoke: true });
  assert.equal(minusOne.instrumental, true);
  assert.equal(minusOne.settings.goal, 'karaoke');

  const fx = applyStyleFix({ style: 'Warm ballad, no autotune', exclude: '' }, 'move-negations');
  assert.match(fx.exclude, /autotune/);
  const fx2 = applyStyleFix({ style: 'Egyptian ballad', exclude: '' }, 'add-firewall');
  assert.match(fx2.exclude, /darbuka/);

  store.deleteVersion(created.id, vA.id);
  assert.equal(store.budgetSummary().spent, 0);
});
