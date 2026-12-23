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

import fs from 'node:fs';

const {
  analyzeStyle, applyStyleFix, moveNegations, appendSpectral, composeSlots, scrubForbiddenStyle,
} = await import('../src/engine/styleLint.js');
const { SLOTS } = await import('../src/engine/knowledge.js');
const { analyzeLyrics, stripLineEndCommas, ensureEnd, stripFullTashkeel } = await import('../src/engine/lyricsLint.js');
const { advise, nextLowLoad, lintSettings } = await import('../src/engine/advisor.js');
const {
  GENRE_PRESETS, GUITAR_KINDS, GUITAR_STYLES, STRING_SECTIONS, STRING_STYLES,
  buildGuitarClause, buildStringsClause, checkPaletteCollision,
  injectInstrumentClause, paletteSectionTags, LIBRARY_SONIC_FILTERS,
} = await import('../src/engine/palettes.js');
const store = await import('../src/store.js');

test('analyzeStyle scores demo song cleanly and flags firewall/negation defects', () => {
  const demo = store.getState().songs[0];
  const ok = analyzeStyle(demo.style, demo.exclude, { route: 'firewall', voiceAttached: false, instrumental: false, karaoke: false });
  assert.equal(ok.metrics.forbiddenCount, 0, 'demo song must have 0 forbidden terms');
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

test('5 Forbidden Style Box rules detect BPM, key, vocal gender, "live", and non-allowed languages, and scrubForbiddenStyle cleans them', () => {
  const dirty = '122 BPM Spanish house in C minor, breathy male baritone and female diva, live-room drums, English and French vocals; smoky tenor saxophone, warm Kuwaiti and Egyptian and Khaleeji Arabic phrasing, 80s studio polish.';
  const before = analyzeStyle(dirty, '');
  const beforeIds = new Set(before.findings.map((f) => f.id));
  assert.ok(beforeIds.has('forbidden-bpm'));
  assert.ok(beforeIds.has('forbidden-key'));
  assert.ok(beforeIds.has('forbidden-gender'));
  assert.ok(beforeIds.has('forbidden-live'));
  assert.ok(beforeIds.has('forbidden-lang'));

  const fixed = applyStyleFix({ style: dirty, exclude: '' }, 'scrub-forbidden');
  const after = analyzeStyle(fixed.style, '');
  assert.equal(after.metrics.forbiddenCount, 0, `expected 0 forbidden terms after scrub, got: ${after.findings.filter((f) => f.id.startsWith('forbidden-')).map((f) => f.msg.en).join(' | ')}`);
  // Preserves allowed languages, instrument registers, and non-language "polish"
  assert.match(fixed.style, /tenor saxophone/);
  assert.match(fixed.style, /Kuwaiti/);
  assert.match(fixed.style, /Egyptian/);
  assert.match(fixed.style, /Khaleeji/);
  assert.match(fixed.style, /Arabic/);
  assert.match(fixed.style, /studio polish/);
  assert.ok(!/\blive\b/i.test(fixed.style));
  assert.ok(!/\bbpm\b/i.test(fixed.style));
});

test('all 800 prompts in prompts.json and all 6-slot composer chips have zero forbidden Style Box terms', () => {
  const lib = JSON.parse(fs.readFileSync(new URL('../src/data/prompts.json', import.meta.url), 'utf8'));
  assert.equal(lib.prompts.length, 800);
  for (const p of lib.prompts) {
    const rText = analyzeStyle(p.text, '');
    assert.equal(rText.metrics.forbiddenCount, 0, `Prompt ${p.id} text has forbidden content: ${rText.findings.filter((f) => f.id.startsWith('forbidden-')).map((f) => f.msg.en).join('; ')}`);
    const rTitle = analyzeStyle(p.title, '');
    assert.equal(rTitle.metrics.forbiddenCount, 0, `Prompt ${p.id} title "${p.title}" has forbidden content`);
  }
  for (const cat of lib.categories) {
    const rCat = analyzeStyle(cat.name, '');
    assert.equal(rCat.metrics.forbiddenCount, 0, `Category ${cat.id} "${cat.name}" has forbidden content`);
  }
  for (const slot of SLOTS) {
    assert.equal(analyzeStyle(slot.placeholder, '').metrics.forbiddenCount, 0, `Slot ${slot.id} placeholder has forbidden content`);
    for (const chip of slot.chips) {
      assert.equal(analyzeStyle(chip, '').metrics.forbiddenCount, 0, `Slot ${slot.id} chip "${chip}" has forbidden content`);
    }
  }
});

test('moveNegations, appendSpectral, and composeSlots transform briefs deterministically', () => {
  const moved = moveNegations('Warm neo-soul ballad, close-miked lead vocal, no autotune, without drums; felt piano.', 'lo-fi hiss');
  assert.ok(!/\bno autotune\b/i.test(moved.style));
  assert.match(moved.exclude, /autotune/);
  assert.match(moved.exclude, /drums/);

  const spec = appendSpectral('Warm jazz trio; upright bass');
  assert.match(spec, /clear high-end air/);

  const slots = { identity: 'late-90s neo-soul', pulse: 'laid-back swung pocket', vocal: 'warm close-miked vocal' };
  assert.match(composeSlots(slots, false), /^Late-90s neo-soul; laid-back swung pocket; warm close-miked vocal\.$/);
  assert.match(composeSlots(slots, true), /^Warm close-miked vocal; late-90s neo-soul; laid-back swung pocket\.$/);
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

test('all 16 genre presets with guitar and strings combinations score >= 92 in analyzeStyle with 0 forbidden terms inside 385–650 chars', () => {
  assert.equal(GENRE_PRESETS.length, 16);
  assert.ok(GUITAR_KINDS.length >= 12);
  assert.ok(GUITAR_STYLES.length >= 9);
  assert.ok(STRING_SECTIONS.length >= 10);
  assert.ok(STRING_STYLES.length >= 8);

  for (const preset of GENRE_PRESETS) {
    const pal = { genre: preset.id, ...preset.defaults };
    const song = store.newSong({
      title: preset.name.en,
      language: preset.id === 'khaleeji-sawt' ? 'ar-kw' : preset.id === 'khaleeji-samri' ? 'ar-kh' : preset.group === 'arabic' ? 'ar-eg' : 'ar',
      palette: pal,
      applyPalette: true,
    });
    const res = analyzeStyle(song.style, song.exclude, { route: song.route, voiceAttached: false, instrumental: false, karaoke: false });
    const errs = res.findings.filter((f) => f.level === 'error');
    assert.equal(res.metrics.forbiddenCount, 0, `${preset.id} had forbidden terms`);
    assert.equal(errs.length, 0, `${preset.id} had errors: ${errs.map((e) => e.id).join(', ')}`);
    assert.ok(res.metrics.chars >= 385 && res.metrics.chars <= 650, `${preset.id} length ${res.metrics.chars} outside 385–650`);
    assert.ok(res.score >= 92, `${preset.id} scored ${res.score} (${res.findings.filter((f) => f.level !== 'pass').map((f) => f.id).join(', ')})`);
  }

  // Special modes: Voice attached, Duet, and Minus-one (-1) bed
  const voiceSong = store.newSong({ voiceAttached: true, language: 'ar-kw', palette: { genre: 'ar-west-neosoul', guitarKind: 'archtop', guitarStyle: 'percussive-jazz', guitarWhere: 'bed', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' }, applyPalette: true });
  const voiceRes = analyzeStyle(voiceSong.style, voiceSong.exclude, { route: voiceSong.route, voiceAttached: true, instrumental: false, karaoke: false });
  assert.equal(voiceRes.metrics.forbiddenCount, 0);
  assert.ok(voiceRes.score >= 92, `voiceAttached score ${voiceRes.score}`);

  const duetSong = store.newSong({ duet: true, language: 'ar-kh', palette: { genre: 'ar-west-ballad', guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'break-solo' }, applyPalette: true });
  const duetRes = analyzeStyle(duetSong.style, duetSong.exclude, { route: duetSong.route, voiceAttached: false, instrumental: false, karaoke: false });
  assert.equal(duetRes.metrics.forbiddenCount, 0);
  assert.ok(duetRes.score >= 92, `duet score ${duetRes.score}`);

  const karaSong = store.newSong({ karaoke: true, palette: { genre: 'ar-west-ballad', guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'bed', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' }, applyPalette: true });
  const karaRes = analyzeStyle(karaSong.style, karaSong.exclude, { route: karaSong.route, voiceAttached: false, instrumental: true, karaoke: true });
  assert.equal(karaRes.metrics.forbiddenCount, 0);
  assert.ok(karaRes.score >= 90, `karaoke score ${karaRes.score}: ${karaRes.findings.map((f) => f.id).join(', ')}`);
});

test('guitar & strings clause builders, in-place injection, 1–3 kHz collision alerts, section tags, and library sonic filters', () => {
  const fwStrings = buildStringsClause({ stringSection: 'arabic-firqa', stringStyle: 'portamento', stringWhere: 'chorus-lift' }, 'firewall');
  const regStrings = buildStringsClause({ stringSection: 'arabic-firqa', stringStyle: 'portamento', stringWhere: 'chorus-lift' }, 'regional');
  assert.ok(!/\barabic\b/i.test(fwStrings), 'firewall strings must omit explicit Arabic word');
  assert.match(regStrings, /Arabic firqa/i);

  // Collision check catches dual unscoped leads, clears when scoped
  assert.ok(checkPaletteCollision({ guitarKind: 'crunch', guitarStyle: 'blues-bends', guitarWhere: 'bed', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'bed' }));
  assert.equal(checkPaletteCollision({ guitarKind: 'crunch', guitarStyle: 'blues-bends', guitarWhere: 'turnarounds', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'break-solo' }), null);
  assert.ok(checkPaletteCollision({ guitarKind: 'crunch', guitarStyle: 'blues-bends', guitarWhere: 'turnarounds', stringSection: 'none' }, true));

  // Inject and then swap guitar clause without clobbering the rest of the brief
  const baseBrief = 'Intimate chamber ballad, warm close-miked lead vocal; fretless bass and rimshot; close-miked felt piano; vocal way up front, clear high-end air.';
  const g1 = buildGuitarClause({ guitarKind: 'nylon', guitarStyle: 'fingerpicked', guitarWhere: 'bed' });
  const withNylon = injectInstrumentClause(baseBrief, g1, 'guitar');
  assert.match(withNylon, /nylon-string guitar playing delicate fingerpicked arpeggios/);
  assert.match(withNylon, /close-miked felt piano/);
  const g2 = buildGuitarClause({ guitarKind: 'archtop', guitarStyle: 'percussive-jazz', guitarWhere: 'turnarounds' });
  const swapped = injectInstrumentClause(withNylon, g2, 'guitar');
  assert.ok(!/nylon-string/.test(swapped), 'previous guitar clause should be replaced cleanly');
  assert.match(swapped, /hollowbody jazz archtop guitar voicing percussive minor-ninth chords answering vocal turnarounds/);
  assert.equal(scrubForbiddenStyle(swapped), swapped);

  // Dynamic lyrics section tags reflect chosen rig
  const tags = paletteSectionTags({ guitarKind: 'flamenco', guitarStyle: 'rasgueado', guitarWhere: 'intro-outro', stringSection: 'solo-violin-east', stringStyle: 'portamento', stringWhere: 'break-solo' });
  assert.ok(tags.some((x) => x.includes('Flamenco Guitar')));
  assert.ok(tags.some((x) => x.includes('Instrumental Break | Solo Violin | Portamento Slides')));

  // Library sonic filters match expected prompts
  const nylonFilter = LIBRARY_SONIC_FILTERS.find((f) => f.id === 'g-acoustic');
  const soloFilter = LIBRARY_SONIC_FILTERS.find((f) => f.id === 's-solo');
  assert.equal(nylonFilter.match({ cat: 'A12', text: 'Warm fingerpicked nylon guitar and felt piano' }), true);
  assert.equal(soloFilter.match({ cat: 'B09', text: 'Expressive solo violin with portamento slides' }), true);
});

test('store CRUD, take billing, and backup roundtrip preserve songs and omit API key', () => {
  store.resetAll();
  const created = store.createSong({ title: 'Test Track', route: 'firewall' });
  assert.equal(store.getSong(created.id).title, 'Test Track');

  const vA = store.addVersion(created.id, { label: '1A', maxMode: true, charge: true });
  store.addVersion(created.id, { label: '1B', maxMode: true, charge: false });
  assert.equal(store.getSong(created.id).versions.length, 2);
  assert.equal(store.budgetSummary().spent, 20);

  store.setAiKey('AIzaSessionOnlyTestKey', false);
  store.update((st) => { st.masteringDone = [0, 2, 5]; }, 'settings');
  store.flushPersist();
  assert.equal(store.getAiKey(), 'AIzaSessionOnlyTestKey');
  assert.equal(globalThis.sessionStorage.getItem('sam.aiKey.session'), 'AIzaSessionOnlyTestKey');
  assert.equal(globalThis.localStorage.getItem('sam.aiKey'), null);
  assert.ok(!globalThis.localStorage.getItem('sam.v1').includes('AIzaSessionOnlyTestKey'));

  store.setAiKey('AIzaRememberedTestKey', true);
  assert.equal(globalThis.localStorage.getItem('sam.aiKey'), 'AIzaRememberedTestKey');
  assert.equal(globalThis.sessionStorage.getItem('sam.aiKey.session'), null);

  const backup = store.exportAll();
  assert.equal(backup.settings.aiKey, undefined);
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

  // Malicious backup payload sanitization (stored DOM XSS regression check)
  const evilSongId = '"><img src=x onerror=alert(1)>';
  const evilVerId = '" onclick="alert(2)';
  store.importAll({
    songs: [{
      id: evilSongId,
      title: 'Imported',
      route: '"><script>',
      applyPalette: true,
      style: 'Custom preserved style',
      palette: { genre: '"><script>', guitarKind: 'nylon', guitarStyle: 'evil', stringSection: 'chamber' },
      versions: [{ id: evilVerId, verdict: 'keep"><svg onload=alert(1)>', snapshot: { styleInf: '80"><script>' } }],
    }],
    ledger: [{ id: '<img src=x>', songId: evilSongId, versionId: evilVerId, kind: '<script>evil</script>', credits: 10 }],
  });
  const impSong = store.getState().songs[0];
  assert.match(impSong.id, /^[A-Za-z0-9_-]+$/);
  assert.equal(impSong.route, 'general');
  assert.equal(impSong.style, 'Custom preserved style');
  assert.equal(impSong.palette.genre, '');
  assert.equal(impSong.palette.guitarKind, 'nylon');
  assert.equal(impSong.palette.guitarStyle, 'fingerpicked');
  assert.equal(impSong.palette.stringSection, 'chamber');
  assert.match(impSong.versions[0].id, /^[A-Za-z0-9_-]+$/);
  assert.equal(impSong.versions[0].verdict, 'pending');
  assert.equal(impSong.versions[0].snapshot.styleInf, 80);
  assert.equal(store.getState().ledger[0].kind, 'other');
  assert.equal(store.getState().ledger[0].songId, impSong.id);
  assert.equal(store.getAiKey(), 'AIzaRememberedTestKey');
});

test('calibrated taxonomy v2.0: every option token has 0 forbidden terms and all 8 Quick Studio Cores compile 3 high-scoring proposals', async () => {
  const tax = await import('../src/engine/taxonomy.js');

  const allTokens = [
    ...tax.TAXONOMY_GENRES,
    ...Object.values(tax.SUBGENRES_MAP).flat(),
    ...tax.VOCAL_DIALECT_CONTEXTS.map((d) => d.slot4Token).filter(Boolean),
    ...tax.MOOD_OPTIONS,
    ...tax.PERCEIVED_PULSES.map((p) => p.prose),
    ...Object.values(tax.ENERGY_ARC_PROSE).map((e) => e.prose),
    ...tax.INSTRUMENT_OPTIONS,
    ...tax.PRODUCTION_STYLES,
    ...tax.MIX_MASTER_OPTIONS,
    ...Object.values(tax.ADAPTIVE_SPECTRAL_CLAUSES).map((p) => p.clause),
    ...tax.DRUM_DESIGNS,
    ...tax.GROOVE_FEELS,
    ...tax.BASS_LOW_END,
    ...tax.SYNTH_KEYS_TEXTURES,
    ...tax.HARMONY_COLORS_SAFE,
    ...tax.ARRANGEMENT_FORMS,
    ...tax.EAR_CANDY_OPTIONS,
    ...tax.SPACE_DELAY_REVERB,
    ...tax.VOCAL_TYPES.map((v) => v.token).filter(Boolean),
    ...tax.VOCAL_CHARACTERS,
    ...tax.VOCAL_EFFECTS,
  ];

  for (const tok of allTokens) {
    const r = analyzeStyle(tok, '');
    assert.equal(r.metrics.forbiddenCount, 0, `Taxonomy token "${tok}" triggered forbidden rule: ${r.findings.filter((f) => f.id.startsWith('forbidden-')).map((f) => f.msg.en).join('; ')}`);
    assert.ok(!r.findings.some((f) => f.id === 'vague'), `Taxonomy token "${tok}" triggered vague word warning`);
  }

  assert.equal(tax.QUICK_STUDIO_CORES.length, 8);
  for (const core of tax.QUICK_STUDIO_CORES) {
    const song = store.newSong({ title: core.id, language: 'ar-eg', route: core.route });
    const proposals = tax.compileBlueprintProposals(song, { ...core.blueprint, coreId: core.id, mixProfile: core.mixProfile }, core.palette);
    assert.equal(proposals.length, 3, `Core ${core.id} must emit 3 proposals`);
    const uniqueStyles = new Set(proposals.map((p) => p.style));
    assert.equal(uniqueStyles.size, 3, `Core ${core.id} proposals must be distinct`);

    for (const prop of proposals) {
      const res = analyzeStyle(prop.style, prop.exclude, { route: prop.route, voiceAttached: false, instrumental: false, karaoke: false });
      const errs = res.findings.filter((f) => f.level === 'error');
      assert.equal(res.metrics.forbiddenCount, 0, `${core.id}/${prop.id} had forbidden terms`);
      assert.equal(errs.length, 0, `${core.id}/${prop.id} had errors: ${errs.map((e) => `${e.id}: ${e.msg.en}`).join(' | ')}`);
      assert.ok(prop.style.length >= 350 && prop.style.length <= 650, `${core.id}/${prop.id} length ${prop.style.length} outside 350–650`);
      assert.match(prop.style, /Egyptian Arabic phrasing/, `${core.id}/${prop.id} must preserve Slot-4 dialect phrasing`);
      assert.ok(res.score >= 92, `${core.id}/${prop.id} scored ${res.score} (${res.findings.filter((f) => f.level !== 'pass').map((f) => f.id).join(', ')})`);
    }
  }

  // Minus-one (-1) blueprint compilation bans melodic solo leads automatically
  const minusSong = store.newSong({ title: 'Minus One', karaoke: true });
  const minusProps = tax.compileBlueprintProposals(
    minusSong,
    { genre: 'R&B', subgenre: 'Late-90s Neo-Soul', goal: 'Pure -1 Backing Track (Minus-One)', instruments: ['Solo Violin (Portamento)', 'Saxophone', 'Rhodes'] },
    { guitarKind: 'clean-strat', guitarStyle: 'percussive-jazz', guitarWhere: 'bed', stringSection: 'chamber', stringStyle: 'legato-swells', stringWhere: 'chorus-lift' },
  );
  assert.equal(minusProps.length, 3);
  for (const mp of minusProps) {
    assert.ok(!/solo violin|saxophone/i.test(mp.style), 'Minus-one compiler must filter banned melodic leads');
    const r = analyzeStyle(mp.style, mp.exclude, { route: mp.route, karaoke: true, instrumental: true });
    assert.equal(r.findings.filter((f) => f.level === 'error').length, 0);
    assert.ok(r.score >= 90, `Minus-one proposal scored ${r.score}: ${r.findings.map((f) => f.id).join(', ')}`);
  }
});

test('calibrated v2.0 guardrails: banned street genres, standalone scales/maqam, live studio auto-replacements, S1–S10 matrix, 11 structures, and Arabic vowel stretch fixer', async () => {
  const { SETTINGS_MATRIX, SONG_STRUCTURES, buildStructureSkeleton } = await import('../src/engine/taxonomy.js');
  const { scenarioToSettingsPatch } = await import('../src/engine/advisor.js');
  const { collapseArabicStretch } = await import('../src/engine/lyricsLint.js');

  const dirtyV2 = 'Mahraganat and shaabi and shailat groove in Phrygian maqam, 432Hz [Is_MAX_MODE: MAX], live band with live drums, live strings, live brass and live recording.';
  const before = analyzeStyle(dirtyV2, '');
  const bIds = new Set(before.findings.map((f) => f.id));
  assert.ok(bIds.has('forbidden-genre'));
  assert.ok(bIds.has('forbidden-key'));
  assert.ok(bIds.has('forbidden-live'));
  assert.ok(bIds.has('fake-codes'));
  assert.ok(bIds.has('dsp'));

  const cleaned = scrubForbiddenStyle(dirtyV2);
  const after = analyzeStyle(cleaned, '');
  assert.equal(after.metrics.forbiddenCount, 0);
  assert.match(cleaned, /acoustic studio band/i);
  assert.match(cleaned, /tight acoustic studio drum kit/i);
  assert.match(cleaned, /unison studio string section/i);
  assert.match(cleaned, /tight studio horn section/i);
  assert.match(cleaned, /natural studio room tracking/i);

  // S1–S10 Settings Matrix + S2 Cover Fidelity drag warning
  assert.equal(SETTINGS_MATRIX.length, 10);
  for (const sc of SETTINGS_MATRIX) {
    const patch = scenarioToSettingsPatch(sc.id, 3.5);
    assert.equal(patch.variety, 0, `${sc.id} must lock Variety to Off (0)`);
  }
  const s1Patch = scenarioToSettingsPatch('S1_TEXT_BLUEPRINT', 3.5);
  assert.equal(s1Patch.duration, '3:45'); // 3:30 + 15s tight buffer

  const s2Warn = analyzeStyle('Late-90s neo-soul ballad, close-miked lead vocal; unhurried adagio sway; felt piano; vocal way up front, clear air.', '', { scenario: 'S2_COVER_FIDELITY' });
  assert.ok(s2Warn.findings.some((f) => f.id === 'cover-drag'));
  const s2SetWarn = lintSettings({ style: 'unhurried sway', settings: { scenario: 'S2_COVER_FIDELITY', model: 'v6', variety: 0, maxMode: true } });
  assert.ok(s2SetWarn.some((f) => f.id === 'set-s2-drag'));

  // 11 Song Structures -> valid compound Lyrics Box skeletons
  assert.equal(SONG_STRUCTURES.length, 11);
  for (const st of SONG_STRUCTURES) {
    const skel = buildStructureSkeleton(st.id, { guitarKind: 'nylon', stringSection: 'chamber' }, { instrumental: true });
    const lyRes = analyzeLyrics(skel, { instrumental: true });
    assert.ok(lyRes.findings.some((f) => f.id === 'end-ok'), `Structure ${st.id} skeleton missing [End]`);
    assert.ok(!lyRes.findings.some((f) => f.id === 'tag-budget'), `Structure ${st.id} skeleton exceeded tag budget`);
  }

  // Arabic root-vowel stretching detection & collapse fixer
  const stretched = '[Verse 1 | Felt Piano | Close Vocal]\nياااا حبيييبي تعال\nروووحي معاك\n\n[End]';
  const stRes = analyzeLyrics(stretched, { mode: 'ballad' });
  assert.ok(stRes.findings.some((f) => f.id === 'ar-stretch'));
  const collapsed = collapseArabicStretch(stretched);
  assert.match(collapsed, /يا حبيبي تعال/);
  assert.match(collapsed, /روحي معاك/);
  assert.ok(!analyzeLyrics(collapsed, { mode: 'ballad' }).findings.some((f) => f.id === 'ar-stretch'));

  // 1-click Desk Quick Studio Core song initializer across all 8 cores & 4 dialects
  const { QUICK_STUDIO_CORES, buildQuickCoreSongInit } = await import('../src/engine/taxonomy.js');
  const dialects = ['ar-eg', 'ar-kw', 'ar-kh', 'ar'];
  for (let i = 0; i < QUICK_STUDIO_CORES.length; i += 1) {
    const core = QUICK_STUDIO_CORES[i];
    const lang = dialects[i % dialects.length];
    const init = buildQuickCoreSongInit(core.id, lang);
    assert.ok(init, `buildQuickCoreSongInit returned null for ${core.id}`);
    const created = store.createSong(init);
    assert.equal(created.settings.variety, 0);
    assert.equal(created.settings.scenario, core.scenario);
    const res = analyzeStyle(created.style, created.exclude, {
      route: created.route,
      voiceAttached: created.voiceAttached,
      instrumental: created.instrumental,
      karaoke: created.karaoke,
      scenario: created.settings.scenario,
    });
    assert.equal(res.metrics.forbiddenCount, 0, `Quick Core ${core.id} init had forbidden terms`);
    assert.ok(created.style.length >= 350 && created.style.length <= 650, `Quick Core ${core.id} length ${created.style.length} outside 350–650`);
    assert.ok(res.score >= 92, `Quick Core ${core.id} scored ${res.score}`);
  }
});
