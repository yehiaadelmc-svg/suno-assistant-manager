import { patchSong } from '../../store.js';
import { t, L, num } from '../../i18n.js';
import { esc, icon, copyText, toast, openModal, debounce } from '../../ui.js';
import { SLOTS, LIMITS, FIREWALL_EXCLUDES, KARAOKE_EXCLUDES } from '../../engine/knowledge.js';
import { analyzeStyle, applyStyleFix, mergeExclude, composeSlots, splitExclude } from '../../engine/styleLint.js';
import {
  DEFAULT_PALETTE, GENRE_PRESETS,
  buildGuitarClause, buildStringsClause,
  applyPaletteToSong, injectInstrumentClause,
} from '../../engine/palettes.js';
import {
  DEFAULT_BLUEPRINT, COMPLEXITY_TIERS, QUICK_STUDIO_CORES, ADAPTIVE_SPECTRAL_CLAUSES,
  SUBGENRES_MAP, MOOD_OPTIONS, MOOD_RECOMMENDED_CAP, ENERGY_ARC_PROSE,
  EXCLUDE_FIREWALL_PRESETS, INSTRUMENT_OPTIONS, RECOMMENDED_INSTRUMENT_CAP,
  MINUS_ONE_BANNED_LEADS, VOCAL_CHARACTER_CAP,
  inferSpectralProfile, buildStructureSkeleton, compileBlueprintProposals,
} from '../../engine/taxonomy.js';
import {
  visibleLanes, renderChipPicker, renderLaneBody, renderRackFooter, toggleCapped,
} from './blueprintLanes.js';
import { renderFindings, scoreRing, styleLintCtx, ensureAiConfigured } from '../shared.js';
import { openLibraryPicker } from '../libraryPicker.js';
import { aiReady, draftStyle } from '../../ai.js';

const COMMON_EXCLUDES = ['autotune', 'harsh distortion', 'muddy low-mids', 'EDM drop', 'trap hi-hats', 'lo-fi hiss', 'harsh clipping', 'mumble', 'spoken word'];

export function render(root, song, ctx) {
  let bp = { ...DEFAULT_BLUEPRINT, ...(song.blueprint || {}) };
  let pal = { ...DEFAULT_PALETTE, ...(song.palette || {}) };
  let lane = 'core';
  let genreGroup = 'all';
  let syncRig = true;
  let instFilter = '';
  let moodFilter = '';
  let showProposals = true;

  root.innerHTML = `
  <div class="style-layout">
    <div class="stack">
      <section class="card palette-rack" id="palette-rack" aria-labelledby="pal-h">
        <div class="card-head pal-head">
          <div>
            <h2 id="pal-h">${icon('bolt')}${t('Studio Blueprint Architect · v6 Calibrated', 'مهندس المخطط الاستوديوي · معاير لـ v6')}</h2>
            <p class="card-sub">${t('8 Quick Studio Cores, 7 calibrated modules, Guitars & Strings rig, and 3 ready proposals.', '٨ أنوية استوديو سريعة، ٧ وحدات معايرة، الجيتار والوتريات، و٣ مقترحات جاهزة.')}</p>
          </div>
          <div class="seg seg-sm" id="bp-tiers" role="group" aria-label="${t('Complexity tier', 'مستوى التفصيل')}">
            ${COMPLEXITY_TIERS.map((tr) => `<button type="button" data-tier="${tr.id}" id="bp-tier-${tr.id}" class="${bp.tier === tr.id ? 'on' : ''}" title="${esc(L(tr.desc))}">${esc(L(tr.label))}</button>`).join('')}
          </div>
        </div>

        <div class="bp-cores-wrap">
          <span class="eyebrow">${t('Quick Studio Cores (1-click calibrated rigs)', 'أنوية الاستوديو السريعة (ضبط فوري متكامل)')}</span>
          <div class="bp-cores" id="bp-cores">
            ${QUICK_STUDIO_CORES.map((c) => `
              <button type="button" class="bp-core ${bp.coreId === c.id ? 'on' : ''}" data-core="${c.id}" id="bp-core-${c.id}">
                <span class="bp-core-title" dir="auto">${esc(L(c.label))}</span>
                <span class="bp-core-meta"><span class="badge" dir="ltr">${esc(c.model)}</span><span class="badge badge-amber" dir="ltr">${esc(ADAPTIVE_SPECTRAL_CLAUSES[c.mixProfile]?.short || 'A')}</span></span>
              </button>`).join('')}
          </div>
        </div>

        <div class="seg pal-lanes-bar" id="pal-lanes" role="tablist" aria-label="${t('Blueprint modules', 'وحدات المخطط')}"></div>
        <div id="pal-body" class="pal-body"></div>
        <div id="pal-foot" class="pal-foot"></div>
      </section>

      <section class="card" aria-labelledby="st-h">
        <div class="card-head">
          <div><h2 id="st-h">${icon('sliders')}${t('Style of Music', 'صندوق الأسلوب')}</h2><p class="card-sub">${t(`Custom Mode · ${LIMITS.styleMin}–${LIMITS.styleIdeal} characters (cap ${LIMITS.styleMax}) · weight decays left to right`, `Custom Mode · ${num(LIMITS.styleMin)}–${num(LIMITS.styleIdeal)} حرفاً (سقف ${num(LIMITS.styleMax)}) · الوزن يتناقص من اليسار لليمين`)}</p></div>
          <div class="row">
            <button class="btn btn-sm btn-ghost" id="st-library" type="button">${icon('library')}${t('Library', 'المكتبة')}</button>
            <button class="btn btn-sm btn-ghost" id="st-ai" type="button">${icon('sparkle')}${t('AI 3-Draft', '٣ مسودات ذكية')}</button>
            <button class="btn btn-sm" id="st-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
          </div>
        </div>
        <textarea class="textarea code" id="st-style" rows="7" spellcheck="false" dir="ltr" placeholder="Late-night neo-soul studio ballad, warm close-miked lead vocal; laid-back behind-the-beat rimshot and kick locked with gliding fingerstyle bass; close-miked felt piano…">${esc(song.style)}</textarea>
        <div class="meter-wrap">
          <div class="meter" id="st-meter" aria-hidden="true">
            <span class="zone" style="inset-inline-start:${(LIMITS.styleMin / LIMITS.styleMax) * 100}%; width:${((LIMITS.styleIdeal - LIMITS.styleMin) / LIMITS.styleMax) * 100}%"></span>
            <span class="fill" id="st-fill"></span>
            <span class="tick" style="inset-inline-start:${(LIMITS.styleFloor / LIMITS.styleMax) * 100}%"></span>
          </div>
          <div class="meter-labels"><span>0</span><span>${LIMITS.styleFloor}</span><span>${LIMITS.styleMin}</span><span>${LIMITS.styleIdeal}</span><span>${LIMITS.styleMax}</span></div>
        </div>
        <div class="front-window" id="st-front" dir="ltr"></div>
        <div class="row quick-fixes">
          <button class="btn btn-xs" data-fix="scrub-forbidden" id="st-fix-forbidden" type="button">${icon('wand')}${t('Clean forbidden terms', 'تنظيف المحظورات')}</button>
          <button class="btn btn-xs" data-fix="append-spectral" id="st-fix-spectral" type="button">${icon('wand')}${t('Append v6 spectral clause', 'أضف جملة التعويض الطيفي')}</button>
          <button class="btn btn-xs" data-fix="move-negations" id="st-fix-neg" type="button">${icon('wand')}${t('Move negations to Exclude', 'انقل النفي إلى الاستبعاد')}</button>
          ${song.karaoke ? `<button class="btn btn-xs" data-fix="karaoke-phrase" id="st-fix-kara" type="button">${icon('wand')}${t('Insert -1 accompaniment wording', 'أدرج صياغة المرافقة -1')}</button>` : ''}
        </div>
      </section>

      <section class="card" aria-labelledby="ex-h">
        <div class="card-head">
          <div><h2 id="ex-h">${icon('shield')}${t('Exclude Styles Firewall', 'جدار الاستبعادات Exclude Styles')}</h2><p class="card-sub">${t('Bare nouns, auto-strips “no”. 2–4 decisive items.', 'أسماء مجردة بلا no. من ٢ إلى ٤ عناصر حاسمة.')}</p></div>
          <button class="btn btn-sm" id="ex-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
        </div>
        <textarea class="textarea code" id="st-exclude" rows="2" spellcheck="false" dir="ltr" placeholder="darbuka, tabla, riq, oriental percussion">${esc(song.exclude)}</textarea>
        <div class="stack-sm ex-suggest">
          <div class="chips" id="ex-presets">
            ${EXCLUDE_FIREWALL_PRESETS.map((pr) => `<button class="chip" id="ex-preset-${pr.id}" data-addex="${esc(pr.value)}" type="button" title="${esc(pr.value)}">${icon('shield')}${esc(L(pr.label))}</button>`).join('')}
          </div>
          <div class="row" id="ex-firewall-row" ${song.route === 'firewall' ? '' : 'hidden'}><span class="eyebrow">${t('Firewall', 'جدار العزل')}</span><button class="chip" id="ex-add-firewall" data-addex="${FIREWALL_EXCLUDES.join(', ')}" type="button">${icon('plus')}${FIREWALL_EXCLUDES.join(', ')}</button></div>
          ${song.karaoke ? `<div class="row"><span class="eyebrow">-1</span><button class="chip" id="ex-add-karaoke" data-addex="${KARAOKE_EXCLUDES.join(', ')}" type="button">${icon('plus')}${KARAOKE_EXCLUDES.join(', ')}</button></div>` : ''}
          <div class="chips" id="ex-chips">${COMMON_EXCLUDES.map((x, i) => `<button class="chip" id="ex-chip-${i}" data-addex="${x}" type="button">${icon('plus')}${x}</button>`).join('')}</div>
        </div>
      </section>

      <details class="card composer" id="composer" ${song.style ? '' : 'open'}>
        <summary class="card-head composer-summary" id="composer-toggle">
          <div><h2>${icon('layers')}${t('6-slot manual composer', 'مترجم الخانات الست اليدوي')}</h2><p class="card-sub">${t('Fine-tune individual slots directly, then apply to the Style Box.', 'عدّل كل خانة يدوياً ثم طبّقها على صندوق الأسلوب.')}</p></div>
          <span class="chev">${icon('arrow')}</span>
        </summary>
        <div class="slots">
          ${SLOTS.map((s) => `
          <div class="slot" data-slot="${s.id}">
            <div class="slot-head"><span class="slot-n">${num(s.n)}</span><div><strong>${esc(L(s.title))}</strong><p class="faint small">${esc(L(s.hint))}</p></div></div>
            <textarea class="textarea code slot-input" rows="2" dir="ltr" id="slot-${s.id}" data-slot-input="${s.id}" placeholder="${esc(s.placeholder)}">${esc(song.slots?.[s.id] || '')}</textarea>
            <div class="chips">${s.chips.map((c, ci) => `<button class="chip" type="button" id="slot-chip-${s.id}-${ci}" data-chip="${s.id}" data-val="${esc(c)}">${icon('plus')}${esc(c.length > 60 ? c.slice(0, 58) + '…' : c)}</button>`).join('')}</div>
          </div>`).join('')}
        </div>
        <div class="composer-foot">
          <label class="switch"><input type="checkbox" id="slot-vfirst" ${song.vocalsFirst ? 'checked' : ''} /><span class="track"></span>${t('Vocals-first override (dense arrangements)', 'قاعدة الصوت أولاً (للتوزيعات الكثيفة)')}</label>
          <div class="copy-block"><div class="copy-head"><span class="eyebrow">${t('Preview', 'معاينة')} · <span id="slot-count">0</span> ${t('chars', 'حرف')}</span>
            <button class="btn btn-sm btn-primary" id="slot-apply" type="button">${icon('check')}${t('Apply to Style Box', 'طبّق على صندوق الأسلوب')}</button></div>
            <pre id="slot-preview"></pre></div>
        </div>
      </details>
    </div>

    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="an-h">
        <div class="analysis-top">
          <div id="st-score"></div>
          <div><h2 id="an-h">${t('Style analysis', 'تحليل الأسلوب')}</h2><p class="card-sub">${t('Calibrated v2.0 guardrails', 'حواجز v2.0 المعايرة')}</p></div>
        </div>
        <dl class="metrics" id="st-metrics"></dl>
        <div id="st-findings"></div>
      </section>
    </aside>
  </div>`;

  const styleEl = root.querySelector('#st-style');
  const exEl = root.querySelector('#st-exclude');
  const palLanesEl = root.querySelector('#pal-lanes');
  const palBody = root.querySelector('#pal-body');
  const palFoot = root.querySelector('#pal-foot');

  const analyze = () => {
    const fwRow = root.querySelector('#ex-firewall-row');
    if (fwRow) fwRow.hidden = song.route !== 'firewall';
    const res = analyzeStyle(styleEl.value, exEl.value, styleLintCtx(song));
    const chars = styleEl.value.trim().length;
    const fill = root.querySelector('#st-fill');
    fill.style.width = `${Math.min(100, (chars / LIMITS.styleMax) * 100)}%`;
    fill.className = `fill ${chars >= LIMITS.styleMin && chars <= LIMITS.styleIdeal ? 'ok' : chars > LIMITS.styleIdeal ? 'over' : ''}`;
    const v = styleEl.value.trim();
    root.querySelector('#st-front').innerHTML = v ? `<mark title="${t(`First ${LIMITS.styleFloor} characters — highest attention weight`, `أول ${num(LIMITS.styleFloor)} حرفاً — أعلى وزن انتباه`)}">${esc(v.slice(0, LIMITS.styleFloor))}</mark>${esc(v.slice(LIMITS.styleFloor, 260))}${v.length > 260 ? '…' : ''}` : `<span class="faint">${t(`The first ${LIMITS.styleFloor} characters will be highlighted here — keep genre and voice inside.`, `ستظهر أول ${num(LIMITS.styleFloor)} حرفاً مظللة هنا — أبقِ النوع والصوت داخلها.`)}</span>`;
    root.querySelector('#st-score').innerHTML = scoreRing(v ? res.score : null, false, t('score', 'النتيجة'));
    const m = res.metrics;
    root.querySelector('#st-metrics').innerHTML = `
      <div><dt>${t('Characters', 'الأحرف')}</dt><dd>${num(m.chars)}</dd></div>
      <div><dt>${t('Sentences', 'الجمل')}</dt><dd>${num(m.sentences || 0)}</dd></div>
      <div><dt>${t('Players', 'الآلات')}</dt><dd>${num(m.instruments || 0)}</dd></div>
      <div><dt>${t('Rules', 'القواعد')}</dt><dd class="${m.forbiddenCount ? 'red' : v ? 'green' : ''}">${v ? (m.forbiddenCount ? num(m.forbiddenCount) : t('Clean', 'سليم')) : '—'}</dd></div>`;
    root.querySelector('#st-findings').innerHTML = renderFindings(res.findings);
    ctx.refreshBadges();
  };

  const slotVals = () => Object.fromEntries(SLOTS.map((s) => [s.id, root.querySelector(`#slot-${s.id}`).value]));
  const setSlotInputs = (slotsObj = {}) => {
    SLOTS.forEach((s) => {
      const el = root.querySelector(`#slot-${s.id}`);
      if (el && slotsObj[s.id] != null) el.value = slotsObj[s.id];
    });
  };
  const vfirst = root.querySelector('#slot-vfirst');
  const drawPreview = () => {
    const out = composeSlots(slotVals(), vfirst.checked);
    root.querySelector('#slot-preview').textContent = out || t('Fill the slots to compose a brief…', 'املأ الخانات لتركيب الموجز…');
    root.querySelector('#slot-count').textContent = num(out.length);
  };

  const snapshotState = () => ({
    style: styleEl.value,
    exclude: exEl.value,
    route: song.route,
    slots: { ...(song.slots || {}) },
    palette: { ...pal },
    blueprint: JSON.parse(JSON.stringify(bp)),
    family: song.settings?.family || 'polished',
  });

  const restoreState = (snap) => {
    pal = { ...snap.palette };
    bp = { ...snap.blueprint };
    styleEl.value = snap.style;
    exEl.value = snap.exclude;
    setSlotInputs(snap.slots);
    patchSong(song.id, {
      style: snap.style,
      exclude: snap.exclude,
      route: snap.route,
      slots: snap.slots,
      palette: { ...pal },
      blueprint: { ...bp },
      settings: { ...song.settings, family: snap.family },
    });
    drawPalette();
    drawPreview();
    analyze();
  };

  const setValues = (style, exclude, extra = {}) => {
    if (style != null) styleEl.value = style;
    if (exclude != null) exEl.value = exclude;
    patchSong(song.id, { style: styleEl.value, exclude: exEl.value, ...extra });
    analyze();
  };

  const persistBpPal = debounce(() => {
    patchSong(song.id, { blueprint: { ...bp }, palette: { ...pal } });
  }, 100);

  const drawPalette = () => {
    root.querySelectorAll('#bp-tiers [data-tier]').forEach((b) => b.classList.toggle('on', b.dataset.tier === bp.tier));
    root.querySelectorAll('#bp-cores [data-core]').forEach((b) => b.classList.toggle('on', b.dataset.core === bp.coreId));

    const lanes = visibleLanes(bp.tier);
    if (!lanes.some((l) => l.id === lane)) lane = 'core';
    palLanesEl.innerHTML = lanes.map((l) => `
      <button type="button" role="tab" aria-selected="${lane === l.id}" data-lane="${l.id}" id="pal-lane-${l.id}" class="${lane === l.id ? 'on' : ''}">${icon(l.icon)}${t(l.en, l.ar)}</button>
    `).join('');

    palBody.innerHTML = renderLaneBody({ lane, song, bp, pal, genreGroup, syncRig, moodFilter, instFilter });
    palFoot.innerHTML = renderRackFooter({ song, bp, pal, showProposals });
  };

  const applyProposalObj = (pr, labelMsg) => {
    const snap = snapshotState();
    setValues(pr.style, pr.exclude, {
      palette: { ...pal },
      blueprint: { ...bp, mixProfile: pr.mixProfile },
      route: pr.route,
      settings: { ...song.settings, scenario: pr.scenario || song.settings.scenario },
      pipeline: { ...song.pipeline, style: true },
    });
    toast(labelMsg || t('Calibrated blueprint applied to Style Box', 'تم تطبيق المخطط المعاير على صندوق الأسلوب'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => restoreState(snap),
    });
  };

  // Delegated input & change events inside #palette-rack ---------------------
  const rackEl = root.querySelector('#palette-rack');

  rackEl.addEventListener('change', (e) => {
    const id = e.target.id;
    if (id === 'pal-sync-rig') { syncRig = e.target.checked; return; }
    if (id === 'bp-genre') {
      bp.genre = e.target.value;
      const subs = SUBGENRES_MAP[bp.genre] || [];
      bp.subgenre = subs[0] || '';
      bp.coreId = '';
      bp.mixProfile = inferSpectralProfile(bp, pal);
      persistBpPal(); drawPalette(); return;
    }
    if (id === 'bp-subgenre') { bp.subgenre = e.target.value; bp.coreId = ''; persistBpPal(); drawPalette(); return; }
    if (id === 'bp-goal') {
      bp.goal = e.target.value;
      if (bp.goal === 'Pure -1 Backing Track (Minus-One)') {
        bp.instruments = bp.instruments.filter((x) => !MINUS_ONE_BANNED_LEADS.some((b) => b.toLowerCase() === x.toLowerCase()));
      }
      persistBpPal(); drawPalette(); return;
    }
    if (id === 'bp-structure') { bp.structure = e.target.value; persistBpPal(); drawPalette(); return; }
    if (id === 'bp-prod') { bp.productionStyle = e.target.value; bp.coreId = ''; persistBpPal(); drawPalette(); return; }
    if (id === 'bp-mix') { bp.mixMaster = e.target.value; persistBpPal(); drawPalette(); return; }
    if (id === 'bp-vtype') { bp.vocalType = e.target.value; persistBpPal(); drawPalette(); return; }
    if (id === 'bp-dialect') { bp.dialectCtx = e.target.value; persistBpPal(); drawPalette(); return; }
    if (id === 'bp-energy' || id === 'bp-era') drawPalette();
  });

  rackEl.addEventListener('input', (e) => {
    const id = e.target.id;
    if (id === 'bp-energy') {
      bp.energy = Number(e.target.value);
      e.target.style.setProperty('--p', `${((bp.energy - 1) / 9) * 100}%`);
      const info = ENERGY_ARC_PROSE[bp.energy] || ENERGY_ARC_PROSE[5];
      const numEl = rackEl.querySelector('#bp-energy-num');
      const proseEl = rackEl.querySelector('#bp-energy-prose');
      if (numEl) numEl.textContent = `${num(bp.energy)} / ${num(10)}`;
      if (proseEl) proseEl.textContent = t(info.prose, `${info.ar} — ${info.prose}`);
      persistBpPal();
      return;
    }
    if (id === 'bp-era') { bp.eraNotes = e.target.value; persistBpPal(); return; }
    if (id === 'bp-mood-filter') {
      moodFilter = e.target.value;
      const listEl = rackEl.querySelector('#bp-mood-list');
      const filtered = moodFilter ? MOOD_OPTIONS.filter((m) => m.toLowerCase().includes(moodFilter.toLowerCase())) : MOOD_OPTIONS.slice(0, 26);
      if (listEl) listEl.innerHTML = renderChipPicker(filtered, bp.moods, 'bp-mood', 'bp-mood');
      return;
    }
    if (id === 'bp-inst-filter') {
      instFilter = e.target.value;
      const listEl = rackEl.querySelector('#bp-inst-list');
      const isMinusOne = Boolean(song.karaoke || bp.goal === 'Pure -1 Backing Track (Minus-One)');
      const bannedSet = isMinusOne ? new Set(MINUS_ONE_BANNED_LEADS.map((x) => x.toLowerCase())) : null;
      const filtered = instFilter ? INSTRUMENT_OPTIONS.filter((x) => x.toLowerCase().includes(instFilter.toLowerCase())) : INSTRUMENT_OPTIONS.slice(0, 32);
      if (listEl) listEl.innerHTML = renderChipPicker(filtered, bp.instruments, 'bp-inst', 'bp-inst', bannedSet);
    }
  });

  rackEl.addEventListener('click', (e) => {
    const tierBtn = e.target.closest('[data-tier]');
    if (tierBtn) { bp.tier = tierBtn.dataset.tier; persistBpPal(); drawPalette(); return; }

    const coreBtn = e.target.closest('[data-core]');
    if (coreBtn) {
      const core = QUICK_STUDIO_CORES.find((c) => c.id === coreBtn.dataset.core);
      if (!core) return;
      const snap = snapshotState();
      bp = { ...bp, ...core.blueprint, coreId: core.id, mixProfile: core.mixProfile };
      if (syncRig && core.palette) pal = { ...pal, ...core.palette };
      const proposals = compileBlueprintProposals(song, bp, pal);
      const first = proposals[0];
      setValues(first.style, first.exclude, {
        palette: { ...pal },
        blueprint: { ...bp },
        route: core.route || first.route,
        settings: { ...song.settings, model: core.model, scenario: core.scenario },
      });
      drawPalette();
      toast(t(`Loaded Quick Studio Core: ${L(core.label)}`, `تم تحميل النواة السريعة: ${L(core.label)}`), 'ok', {
        label: t('Undo', 'تراجع'),
        onClick: () => restoreState(snap),
      });
      return;
    }

    const laneBtn = e.target.closest('[data-lane]');
    if (laneBtn) { lane = laneBtn.dataset.lane; drawPalette(); return; }

    if (e.target.closest('#bp-toggle-props')) { showProposals = !showProposals; drawPalette(); return; }

    const propBtn = e.target.closest('[data-apply-prop]');
    if (propBtn) {
      const idx = Number(propBtn.dataset.applyProp);
      const proposals = compileBlueprintProposals(song, bp, pal);
      if (proposals[idx]) applyProposalObj(proposals[idx], t(`Applied ${L(proposals[idx].title)}`, `تم تطبيق ${L(proposals[idx].title)}`));
      return;
    }

    if (e.target.closest('#bp-send-structure')) {
      const prevLyrics = song.lyrics || '';
      const skel = buildStructureSkeleton(bp.structure, pal, { instrumental: song.instrumental || song.karaoke });
      const nextLyrics = prevLyrics.trim() ? `${prevLyrics.trim()}\n\n${skel}` : skel;
      patchSong(song.id, { lyrics: nextLyrics, blueprint: { ...bp } });
      ctx.refreshBadges();
      toast(t('Structure meta-tag skeleton sent to Lyrics Box', 'تم إرسال هيكل الوسوم المركبة إلى صندوق الكلمات'), 'ok', {
        label: t('Undo', 'تراجع'),
        onClick: () => { patchSong(song.id, { lyrics: prevLyrics }); ctx.refreshBadges(); },
      });
      return;
    }

    const pulseBtn = e.target.closest('[data-bp-pulse]');
    if (pulseBtn && !pulseBtn.disabled) { bp.pulse = pulseBtn.dataset.bpPulse; persistBpPal(); drawPalette(); return; }

    const profBtn = e.target.closest('[data-bp-prof]');
    if (profBtn) { bp.mixProfile = profBtn.dataset.bpProf; persistBpPal(); drawPalette(); return; }

    const arrayToggles = [
      ['bpMood', 'moods', MOOD_RECOMMENDED_CAP],
      ['bpInst', 'instruments', RECOMMENDED_INSTRUMENT_CAP],
      ['bpVchar', 'vocalChars', VOCAL_CHARACTER_CAP],
      ['bpVfx', 'vocalEffects', 3],
      ['bpDrum', 'drums', 2],
      ['bpGroove', 'groove', 2],
      ['bpBass', 'bass', 2],
      ['bpKeys', 'keys', 2],
      ['bpHarm', 'harmony', 2],
      ['bpForm', 'form', 2],
      ['bpCandy', 'earCandy', 2],
      ['bpSpace', 'space', 2],
    ];
    for (const [dataKey, field, cap] of arrayToggles) {
      const attr = `data-${dataKey.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
      const btn = e.target.closest(`[${attr}]`);
      if (btn && !btn.disabled) {
        const { list, capped } = toggleCapped(bp[field], btn.dataset[dataKey], cap);
        if (capped) {
          toast(t(`Capped at ${num(cap)} items to prevent v6 prompt fatigue`, `الحد الأقصى ${num(cap)} عناصر لمنع إرهاق أمر v6`), 'err');
          return;
        }
        bp[field] = list;
        persistBpPal();
        drawPalette();
        return;
      }
    }

    const grpBtn = e.target.closest('[data-pal-group]');
    if (grpBtn) { genreGroup = grpBtn.dataset.palGroup; drawPalette(); return; }

    const genBtn = e.target.closest('[data-pal-genre]');
    if (genBtn) {
      const id = genBtn.dataset.palGenre;
      const snap = snapshotState();
      pal.genre = id;
      const preset = GENRE_PRESETS.find((g) => g.id === id);
      if (preset && syncRig) Object.assign(pal, preset.defaults);
      const built = applyPaletteToSong(song, pal);
      setSlotInputs(built.slots);
      setValues(built.style, built.exclude, {
        palette: { ...pal },
        slots: built.slots,
        route: built.route,
        settings: { ...song.settings, family: built.family },
      });
      drawPalette();
      drawPreview();
      toast(t('Sonic blueprint loaded into Style Box', 'تم تحميل القالب الصوتي في صندوق الأسلوب'), 'ok', {
        label: t('Undo', 'تراجع'),
        onClick: () => restoreState(snap),
      });
      return;
    }

    const gk = e.target.closest('[data-pal-gk]');
    if (gk) { pal.guitarKind = gk.dataset.palGk; persistBpPal(); drawPalette(); return; }
    const gs = e.target.closest('[data-pal-gs]');
    if (gs) { pal.guitarStyle = gs.dataset.palGs; persistBpPal(); drawPalette(); return; }
    const gw = e.target.closest('[data-pal-gw]');
    if (gw) { pal.guitarWhere = gw.dataset.palGw; persistBpPal(); drawPalette(); return; }

    const ss = e.target.closest('[data-pal-ss]');
    if (ss) { pal.stringSection = ss.dataset.palSs; persistBpPal(); drawPalette(); return; }
    const st = e.target.closest('[data-pal-st]');
    if (st) { pal.stringStyle = st.dataset.palSt; persistBpPal(); drawPalette(); return; }
    const sw = e.target.closest('[data-pal-sw]');
    if (sw) { pal.stringWhere = sw.dataset.palSw; persistBpPal(); drawPalette(); return; }

    if (e.target.closest('#pal-inject-guitar')) {
      const clause = buildGuitarClause(pal);
      if (!clause) return;
      const snap = snapshotState();
      const nextStyle = injectInstrumentClause(styleEl.value, clause, 'guitar');
      setValues(nextStyle, null, { palette: { ...pal } });
      toast(t('Guitar clause injected into Style Box', 'تم إدراج صياغة الجيتار في صندوق الأسلوب'), 'ok', {
        label: t('Undo', 'تراجع'),
        onClick: () => restoreState(snap),
      });
      return;
    }

    if (e.target.closest('#pal-inject-strings')) {
      const preset = GENRE_PRESETS.find((g) => g.id === pal.genre);
      const clause = buildStringsClause(pal, preset ? preset.route : song.route, song.karaoke);
      if (!clause) return;
      const snap = snapshotState();
      const nextStyle = injectInstrumentClause(styleEl.value, clause, 'strings');
      setValues(nextStyle, null, { palette: { ...pal } });
      toast(t('Strings clause injected into Style Box', 'تم إدراج صياغة الوتريات في صندوق الأسلوب'), 'ok', {
        label: t('Undo', 'تراجع'),
        onClick: () => restoreState(snap),
      });
      return;
    }

    if (e.target.closest('#pal-apply-all')) {
      const proposals = compileBlueprintProposals(song, bp, pal);
      applyProposalObj(proposals[0], t('Applied Proposal 1 to Style Box', 'تم تطبيق المقترح ١ على صندوق الأسلوب'));
    }
  });

  // Style & Exclude inputs ---------------------------------------------------
  const save = debounce(() => patchSong(song.id, { style: styleEl.value, exclude: exEl.value }), 120);
  styleEl.addEventListener('input', () => { analyze(); save(); });
  exEl.addEventListener('input', () => { analyze(); save(); });

  const runFix = (fix) => {
    const snap = snapshotState();
    const r = applyStyleFix({ style: styleEl.value, exclude: exEl.value }, fix);
    setValues(r.style, r.exclude);
    toast(t('Fix applied', 'تم تطبيق الإصلاح'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => restoreState(snap),
    });
  };

  root.addEventListener('click', (e) => {
    const fix = e.target.closest('[data-fix]');
    if (fix) { runFix(fix.dataset.fix); return; }
    const add = e.target.closest('[data-addex]');
    if (add) { setValues(null, mergeExclude(exEl.value, splitExclude(add.dataset.addex))); return; }
    const chip = e.target.closest('[data-chip]');
    if (chip) {
      const input = root.querySelector(`#slot-${chip.dataset.chip}`);
      const cur = input.value.trim().replace(/[,;.\s]+$/, '');
      input.value = cur ? `${cur}, ${chip.dataset.val}` : chip.dataset.val;
      input.dispatchEvent(new Event('input'));
    }
  });

  const saveSlots = debounce(() => patchSong(song.id, { slots: slotVals(), vocalsFirst: vfirst.checked }), 150);
  root.querySelectorAll('[data-slot-input]').forEach((el) => el.addEventListener('input', () => { drawPreview(); saveSlots(); }));
  vfirst.addEventListener('change', () => { drawPreview(); saveSlots(); });
  root.querySelector('#slot-apply').addEventListener('click', () => {
    const out = composeSlots(slotVals(), vfirst.checked);
    if (!out) { toast(t('Fill at least one slot first', 'املأ خانة واحدة على الأقل'), 'err'); return; }
    const snap = snapshotState();
    setValues(out, null);
    styleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast(t('Style Box updated from slots', 'تم تحديث صندوق الأسلوب من الخانات'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => restoreState(snap),
    });
  });

  root.querySelector('#st-copy').addEventListener('click', (e) => copyText(styleEl.value, 'Style Box', e.currentTarget));
  root.querySelector('#ex-copy').addEventListener('click', (e) => copyText(exEl.value, 'Exclude Styles', e.currentTarget));
  root.querySelector('#st-library').addEventListener('click', () => openLibraryPicker((p, cat, route) => {
    const snap = snapshotState();
    setValues(p.text, mergeExclude(exEl.value, splitExclude(cat.exclude)), {
      sourcePromptId: p.id,
      ...(song.route === 'general' && route !== 'general' ? { route } : {}),
    });
    toast(t('Prompt loaded — tune it to your song', 'تم تحميل الأمر — عدّله ليناسب أغنيتك'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => restoreState(snap),
    });
  }));
  root.querySelector('#st-ai').addEventListener('click', () => openAiDraft(song, (picked) => {
    const snap = snapshotState();
    setValues(picked.style, mergeExclude(exEl.value, splitExclude(picked.exclude)));
    if (picked.slots) {
      setSlotInputs(picked.slots);
      drawPreview(); saveSlots();
    }
    toast(t('AI calibrated proposal applied', 'تم تطبيق المقترح الذكي المعاير'), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => restoreState(snap),
    });
  }));

  drawPalette();
  analyze();
  drawPreview();
}

function openAiDraft(song, onApply) {
  if (!ensureAiConfigured(aiReady)) return;
  let result = null;
  let selectedIdx = 0;
  let reqCtrl = null;
  const dlg = openModal({
    title: t('AI Studio Blueprint Architect · 3 Proposals', 'مهندس المخطط الذكي · ٣ مقترحات معايرة'),
    wide: true,
    body: `
      <div class="field"><label for="ai-idea">${t('Describe the song (any language)', 'صِف الأغنية (بأي لغة)')}</label>
        <textarea class="textarea" id="ai-idea" rows="3" dir="auto" placeholder="${t('e.g. A late-night Kuwaiti or Egyptian love song, intimate close-miked vocal, Rhodes chords and a violin turnaround…', 'مثلاً: أغنية حب كويتية أو مصرية ليلية، صوت حميمي قريب، كوردات رودز وكمان في الفواصل…')}">${esc(song.notes || '')}</textarea></div>
      <div id="ai-out"></div>`,
    actions: [
      { label: t('Close', 'إغلاق') },
      { label: `${t('Generate 3 proposals', 'توليد ٣ مقترحات')}`, kind: 'btn-ghost', onClick: async (d) => {
        const out = d.querySelector('#ai-out');
        const idea = d.querySelector('#ai-idea').value.trim();
        if (!idea) { toast(t('Describe the song first', 'صِف الأغنية أولاً'), 'err'); return true; }
        reqCtrl?.abort();
        reqCtrl = new AbortController();
        out.innerHTML = `<div class="row ai-wait"><span class="spinner"></span><span class="muted">${t('Architecting 3 calibrated proposals with Gemini…', 'جارٍ هندسة ٣ مقترحات معايرة عبر Gemini…')}</span></div>`;
        try {
          result = await draftStyle({ idea, route: song.route, voiceAttached: song.voiceAttached, instrumental: song.instrumental, karaoke: song.karaoke, signal: reqCtrl.signal });
          const props = Array.isArray(result.proposals) && result.proposals.length
            ? result.proposals
            : [{ title: 'Proposal 1', style: result.style, exclude: result.exclude }];
          selectedIdx = 0;
          const renderProps = () => {
            out.innerHTML = `
              <div class="stack-sm">
                ${props.map((pr, idx) => {
                  const res = analyzeStyle(pr.style, pr.exclude, styleLintCtx(song));
                  return `<button type="button" class="pal-tile ${selectedIdx === idx ? 'on' : ''}" data-ai-prop="${idx}" id="ai-prop-${idx}">
                    <span class="pal-tile-top"><strong>${esc(pr.title || `Proposal ${idx + 1}`)}</strong><span class="badge badge-green">${num(pr.style.length)} chars · ${t('Score', 'النتيجة')} ${num(res.score)}</span></span>
                    <small class="mono" dir="ltr">${esc(pr.style)}</small>
                  </button>`;
                }).join('')}
              </div>
              ${result.rationale ? `<p class="muted small">${esc(result.rationale)}</p>` : ''}`;
          };
          renderProps();
          out.onclick = (ev) => {
            const b = ev.target.closest('[data-ai-prop]');
            if (!b) return;
            selectedIdx = Number(b.dataset.aiProp);
            renderProps();
          };
          d.querySelector('#modal-action-2')?.removeAttribute('disabled');
        } catch (err) {
          if (err.name === 'AbortError') return true;
          out.innerHTML = `<div class="finding lv-error"><span class="lv">${icon('x')}</span><span>${esc(err.message)}</span><span></span></div>`;
        }
        return true;
      } },
      { label: t('Apply selected', 'تطبيق المختار'), kind: 'btn-primary', onClick: () => {
        if (!result) return true;
        const props = Array.isArray(result.proposals) && result.proposals.length ? result.proposals : null;
        const picked = props ? props[selectedIdx] || props[0] : result;
        onApply({ style: picked.style, exclude: picked.exclude || result.exclude, slots: selectedIdx === 0 ? result.slots : null });
      } },
    ],
    onMount: (d) => d.querySelector('#modal-action-2')?.setAttribute('disabled', ''),
  });
  dlg.addEventListener('close', () => reqCtrl?.abort(), { once: true });
}
