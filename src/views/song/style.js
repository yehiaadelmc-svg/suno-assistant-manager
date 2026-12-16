import { patchSong } from '../../store.js';
import { t, L, num } from '../../i18n.js';
import { esc, icon, copyText, toast, openModal, debounce } from '../../ui.js';
import { SLOTS, LIMITS, FIREWALL_EXCLUDES, KARAOKE_EXCLUDES } from '../../engine/knowledge.js';
import { analyzeStyle, applyStyleFix, mergeExclude, composeSlots, splitExclude } from '../../engine/styleLint.js';
import {
  DEFAULT_PALETTE, GENRE_GROUPS, GENRE_PRESETS,
  GUITAR_KINDS, GUITAR_STYLES, STRING_SECTIONS, STRING_STYLES, PLAYER_PLACEMENTS,
  buildGuitarClause, buildStringsClause, checkPaletteCollision,
  applyPaletteToSong, injectInstrumentClause,
} from '../../engine/palettes.js';
import { renderFindings, scoreRing, styleLintCtx, ensureAiConfigured } from '../shared.js';
import { openLibraryPicker } from '../libraryPicker.js';
import { aiReady, draftStyle } from '../../ai.js';

const COMMON_EXCLUDES = ['autotune', 'harsh distortion', 'muddy low-mids', 'EDM drop', 'trap hi-hats', 'lo-fi hiss', 'harsh clipping', 'mumble', 'spoken word'];

export function render(root, song, ctx) {
  let lane = 'genre';
  let genreGroup = 'all';
  let syncRig = true;
  let pal = { ...DEFAULT_PALETTE, ...(song.palette || {}) };

  root.innerHTML = `
  <div class="style-layout">
    <div class="stack">
      <section class="card palette-rack" id="palette-rack" aria-labelledby="pal-h">
        <div class="card-head pal-head">
          <div>
            <h2 id="pal-h">${icon('bolt')}${t('Sonic Palette · Genre, Guitars & Strings', 'اللوحة الصوتية · النوع والجيتار والوتريات')}</h2>
            <p class="card-sub">${t('Choose a genre blueprint, guitar kind & playing style, and strings section & bowing.', 'اختر قالب النوع الموسيقي، ونوع وأسلوب عزف الجيتار، وقسم وأسلوب الوتريات.')}</p>
          </div>
          <div class="seg" id="pal-lanes" role="tablist" aria-label="${t('Palette sections', 'أقسام اللوحة الصوتية')}">
            <button type="button" role="tab" data-lane="genre" id="pal-lane-genre" class="on">${icon('compass')}${t('Genres', 'الأنواع')}</button>
            <button type="button" role="tab" data-lane="guitar" id="pal-lane-guitar">${icon('guitar')}${t('Guitars', 'الجيتار')}</button>
            <button type="button" role="tab" data-lane="strings" id="pal-lane-strings">${icon('strings')}${t('Strings', 'الوتريات')}</button>
          </div>
        </div>
        <div id="pal-body" class="pal-body"></div>
        <div id="pal-foot" class="pal-foot"></div>
      </section>

      <section class="card" aria-labelledby="st-h">
        <div class="card-head">
          <div><h2 id="st-h">${icon('sliders')}${t('Style of Music', 'صندوق الأسلوب')}</h2><p class="card-sub">${t(`Custom Mode · ${LIMITS.styleMin}–${LIMITS.styleIdeal} characters · weight decays left to right`, `Custom Mode · ${num(LIMITS.styleMin)}–${num(LIMITS.styleIdeal)} حرفاً · الوزن يتناقص من اليسار لليمين`)}</p></div>
          <div class="row">
            <button class="btn btn-sm btn-ghost" id="st-library" type="button">${icon('library')}${t('Library', 'المكتبة')}</button>
            <button class="btn btn-sm btn-ghost" id="st-ai" type="button">${icon('sparkle')}${t('AI draft', 'مسودة بالذكاء')}</button>
            <button class="btn btn-sm" id="st-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
          </div>
        </div>
        <textarea class="textarea code" id="st-style" rows="7" spellcheck="false" dir="ltr" placeholder="Late-night neo-soul studio ballad, warm close-miked lead vocal; laid-back behind-the-beat rimshot and kick locked with gliding fingerstyle bass; conversational Egyptian Arabic phrasing…">${esc(song.style)}</textarea>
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
          <div><h2 id="ex-h">${icon('shield')}${t('Exclude Styles', 'الاستبعادات Exclude Styles')}</h2><p class="card-sub">${t('Bare nouns, no “no”. 2–4 decisive items.', 'أسماء مجردة بلا no. من ٢ إلى ٤ عناصر حاسمة.')}</p></div>
          <button class="btn btn-sm" id="ex-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
        </div>
        <textarea class="textarea code" id="st-exclude" rows="2" spellcheck="false" dir="ltr" placeholder="autotune, harsh distortion">${esc(song.exclude)}</textarea>
        <div class="stack-sm ex-suggest">
          <div class="row" id="ex-firewall-row" ${song.route === 'firewall' ? '' : 'hidden'}><span class="eyebrow">${t('Firewall', 'جدار العزل')}</span><button class="chip" id="ex-add-firewall" data-addex="${FIREWALL_EXCLUDES.join(', ')}" type="button">${icon('plus')}${FIREWALL_EXCLUDES.join(', ')}</button></div>
          ${song.karaoke ? `<div class="row"><span class="eyebrow">-1</span><button class="chip" id="ex-add-karaoke" data-addex="${KARAOKE_EXCLUDES.join(', ')}" type="button">${icon('plus')}${KARAOKE_EXCLUDES.join(', ')}</button></div>` : ''}
          <div class="chips" id="ex-chips">${COMMON_EXCLUDES.map((x, i) => `<button class="chip" id="ex-chip-${i}" data-addex="${x}" type="button">${icon('plus')}${x}</button>`).join('')}</div>
        </div>
      </section>

      <details class="card composer" id="composer" ${song.style ? '' : 'open'}>
        <summary class="card-head composer-summary" id="composer-toggle">
          <div><h2>${icon('layers')}${t('6-slot composer', 'مترجم الخانات الست')}</h2><p class="card-sub">${t('Build the brief slot by slot, then apply it to the Style Box.', 'ابنِ الموجز خانة بخانة ثم طبّقه على صندوق الأسلوب.')}</p></div>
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
          <div><h2 id="an-h">${t('Style analysis', 'تحليل الأسلوب')}</h2><p class="card-sub">${t('Live checks against the v6 algorithm', 'فحص لحظي وفق خوارزمية v6')}</p></div>
        </div>
        <dl class="metrics" id="st-metrics"></dl>
        <div id="st-findings"></div>
      </section>
    </aside>
  </div>`;

  const styleEl = root.querySelector('#st-style');
  const exEl = root.querySelector('#st-exclude');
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

  // Composer helpers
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
    family: song.settings?.family || 'polished',
  });

  const restoreState = (snap) => {
    pal = { ...snap.palette };
    styleEl.value = snap.style;
    exEl.value = snap.exclude;
    setSlotInputs(snap.slots);
    patchSong(song.id, {
      style: snap.style,
      exclude: snap.exclude,
      route: snap.route,
      slots: snap.slots,
      palette: { ...pal },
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

  // Sonic Palette Rack rendering ---------------------------------------------
  const drawPalette = () => {
    root.querySelectorAll('#pal-lanes [data-lane]').forEach((b) => {
      const on = b.dataset.lane === lane;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
    });

    const activePreset = GENRE_PRESETS.find((g) => g.id === pal.genre);
    const effRoute = activePreset ? activePreset.route : song.route;
    const gClause = buildGuitarClause(pal);
    const sClause = buildStringsClause(pal, effRoute, song.karaoke);
    const gkObj = GUITAR_KINDS.find((g) => g.id === pal.guitarKind) || GUITAR_KINDS[0];
    const gsObj = GUITAR_STYLES.find((g) => g.id === pal.guitarStyle) || GUITAR_STYLES[0];
    const ssObj = STRING_SECTIONS.find((s) => s.id === pal.stringSection) || STRING_SECTIONS[0];
    const stObj = STRING_STYLES.find((s) => s.id === pal.stringStyle) || STRING_STYLES[0];

    if (lane === 'genre') {
      const list = GENRE_PRESETS.filter((g) => genreGroup === 'all' || g.group === genreGroup);
      palBody.innerHTML = `
        <div class="pal-bar">
          <div class="chips" id="pal-groups">
            ${GENRE_GROUPS.map((grp) => `<button type="button" class="chip ${genreGroup === grp.id ? 'on' : ''}" data-pal-group="${grp.id}" id="pal-grp-${grp.id}">${esc(t(grp.en, grp.ar))}</button>`).join('')}
          </div>
          <label class="switch small"><input type="checkbox" id="pal-sync-rig" ${syncRig ? 'checked' : ''} /><span class="track"></span>${t('Load recommended guitar & strings', 'تحميل الجيتار والوتريات الموصى بها')}</label>
        </div>
        <div class="pal-grid" role="listbox" aria-label="${t('Genre blueprints', 'قوالب الأنواع الموسيقية')}">
          ${list.map((g) => {
            const on = pal.genre === g.id;
            const rBadge = g.route === 'firewall' ? 'badge-amber' : g.route === 'regional' ? 'badge-blue' : '';
            const rLabel = g.route === 'firewall' ? t('Firewall', 'عزل') : g.route === 'regional' ? t('Regional', 'إقليمي') : t('General', 'عام');
            return `<button type="button" role="option" aria-selected="${on}" class="pal-tile ${on ? 'on' : ''}" data-pal-genre="${g.id}" id="pal-genre-${g.id}">
              <span class="pal-tile-top"><strong dir="auto">${esc(L(g.name))}</strong><span class="badge ${rBadge}">${esc(rLabel)}</span></span>
              <small dir="auto">${esc(L(g.sub))}</small>
            </button>`;
          }).join('')}
        </div>`;
    } else if (lane === 'guitar') {
      const noG = pal.guitarKind === 'none';
      palBody.innerHTML = `
        <div class="pal-section">
          <span class="eyebrow">${t('1 · Guitar kind & tone', '١ · نوع الجيتار وطابعه')}</span>
          <div class="pal-pills">
            ${GUITAR_KINDS.map((g) => `<button type="button" class="pal-pill ${pal.guitarKind === g.id ? 'on' : ''}" data-pal-gk="${g.id}" id="pal-gk-${g.id}">${esc(L(g.name))}</button>`).join('')}
          </div>
        </div>
        <div class="pal-section ${noG ? 'is-disabled' : ''}">
          <span class="eyebrow">${t('2 · Playing style (ADSR articulation)', '٢ · أسلوب العزف والنطق الحركي')}</span>
          <div class="pal-pills">
            ${GUITAR_STYLES.map((g) => `<button type="button" class="pal-pill ${pal.guitarStyle === g.id ? 'on' : ''}" data-pal-gs="${g.id}" id="pal-gs-${g.id}" ${noG ? 'disabled' : ''}>${esc(L(g.name))}</button>`).join('')}
          </div>
        </div>
        <div class="pal-section ${noG ? 'is-disabled' : ''}">
          <span class="eyebrow">${t('3 · Mix placement (1–3 kHz vocal pocket protection)', '٣ · التموضع الزمني (حماية جيب الغناء 1–3 kHz)')}</span>
          <div class="pal-pills">
            ${PLAYER_PLACEMENTS.map((p) => `<button type="button" class="pal-pill ${pal.guitarWhere === p.id ? 'on' : ''}" data-pal-gw="${p.id}" id="pal-gw-${p.id}" ${noG ? 'disabled' : ''}>${esc(L(p.name))}</button>`).join('')}
          </div>
        </div>
        <div class="pal-clause">
          <code dir="ltr">${gClause ? esc(gClause) : `<span class="faint">${t('Pick a guitar kind above to preview its kinetic v6 clause…', 'اختر نوع جيتار بالأعلى لمعاينة صياغته الحركية لـ v6…')}</span>`}</code>
          <button type="button" class="btn btn-xs" id="pal-inject-guitar" ${noG ? 'disabled' : ''}>${icon('plus')}${t('Inject guitar only', 'أدرج الجيتار فقط')}</button>
        </div>`;
    } else {
      const noS = pal.stringSection === 'none';
      palBody.innerHTML = `
        <div class="pal-section">
          <span class="eyebrow">${t('1 · Strings section & ensemble size', '١ · قسم الوتريات وحجم الفرقة')}</span>
          <div class="pal-pills">
            ${STRING_SECTIONS.map((s) => `<button type="button" class="pal-pill ${pal.stringSection === s.id ? 'on' : ''}" data-pal-ss="${s.id}" id="pal-ss-${s.id}">${esc(L(s.name))}</button>`).join('')}
          </div>
        </div>
        <div class="pal-section ${noS ? 'is-disabled' : ''}">
          <span class="eyebrow">${t('2 · Bowing & articulation style', '٢ · أسلوب القوس والتعبير')}</span>
          <div class="pal-pills">
            ${STRING_STYLES.map((s) => `<button type="button" class="pal-pill ${pal.stringStyle === s.id ? 'on' : ''}" data-pal-st="${s.id}" id="pal-st-${s.id}" ${noS ? 'disabled' : ''}>${esc(L(s.name))}</button>`).join('')}
          </div>
        </div>
        <div class="pal-section ${noS ? 'is-disabled' : ''}">
          <span class="eyebrow">${t('3 · Mix placement (1–3 kHz vocal pocket protection)', '٣ · التموضع الزمني (حماية جيب الغناء 1–3 kHz)')}</span>
          <div class="pal-pills">
            ${PLAYER_PLACEMENTS.map((p) => `<button type="button" class="pal-pill ${pal.stringWhere === p.id ? 'on' : ''}" data-pal-sw="${p.id}" id="pal-sw-${p.id}" ${noS ? 'disabled' : ''}>${esc(L(p.name))}</button>`).join('')}
          </div>
        </div>
        <div class="pal-clause">
          <code dir="ltr">${sClause ? esc(sClause) : `<span class="faint">${t('Pick a strings section above to preview its kinetic v6 clause…', 'اختر قسم وتريات بالأعلى لمعاينة صياغته الحركية لـ v6…')}</span>`}</code>
          <button type="button" class="btn btn-xs" id="pal-inject-strings" ${noS ? 'disabled' : ''}>${icon('plus')}${t('Inject strings only', 'أدرج الوتريات فقط')}</button>
        </div>`;
    }

    const collision = checkPaletteCollision(pal, song.karaoke);
    const sumGenre = activePreset ? L(activePreset.name) : t('Custom genre', 'نوع مخصص');
    const sumGuitar = gkObj.id === 'none' ? t('No guitar', 'بدون جيتار') : `${L(gkObj.name)} · ${L(gsObj.name)}`;
    const sumStrings = ssObj.id === 'none' ? t('No strings', 'بدون وتريات') : `${L(ssObj.name)} · ${L(stObj.name)}`;

    palFoot.innerHTML = `
      ${collision ? `<div class="finding lv-warn pal-warn"><span class="lv">${icon('alert')}</span><span>${esc(L(collision))}</span><span></span></div>` : ''}
      <div class="pal-foot-bar">
        <div class="chips pal-summary">
          <button type="button" class="chip ${activePreset ? 'on' : ''}" data-lane="genre" id="pal-sum-genre">${icon('compass')}<span>${esc(sumGenre)}</span></button>
          <button type="button" class="chip ${gkObj.id !== 'none' ? 'on' : ''}" data-lane="guitar" id="pal-sum-guitar">${icon('guitar')}<span>${esc(sumGuitar)}</span></button>
          <button type="button" class="chip ${ssObj.id !== 'none' ? 'on' : ''}" data-lane="strings" id="pal-sum-strings">${icon('strings')}<span>${esc(sumStrings)}</span></button>
        </div>
        <div class="row">
          ${activePreset?.libCat ? `<a class="btn btn-sm btn-ghost" href="#/library?cat=${activePreset.libCat}" id="pal-lib-cat">${icon('library')}${t('20 family prompts', '٢٠ أمراً من العائلة')}</a>` : ''}
          <button type="button" class="btn btn-sm btn-primary" id="pal-apply-all">${icon('check')}${t('Apply blueprint to Style Box', 'طبّق القالب على صندوق الأسلوب')}</button>
        </div>
      </div>`;
  };

  const persistPal = () => patchSong(song.id, { palette: { ...pal } });

  root.querySelector('#palette-rack').addEventListener('change', (e) => {
    if (e.target.id === 'pal-sync-rig') syncRig = e.target.checked;
  });

  root.querySelector('#palette-rack').addEventListener('click', (e) => {
    const laneBtn = e.target.closest('[data-lane]');
    if (laneBtn) { lane = laneBtn.dataset.lane; drawPalette(); return; }

    const grpBtn = e.target.closest('[data-pal-group]');
    if (grpBtn) { genreGroup = grpBtn.dataset.palGroup; drawPalette(); return; }

    const genBtn = e.target.closest('[data-pal-genre]');
    if (genBtn) {
      const id = genBtn.dataset.palGenre;
      if (pal.genre === id) {
        pal.genre = '';
      } else {
        pal.genre = id;
        const preset = GENRE_PRESETS.find((g) => g.id === id);
        if (preset && syncRig) Object.assign(pal, preset.defaults);
      }
      persistPal();
      drawPalette();
      return;
    }

    const gk = e.target.closest('[data-pal-gk]');
    if (gk) { pal.guitarKind = gk.dataset.palGk; persistPal(); drawPalette(); return; }
    const gs = e.target.closest('[data-pal-gs]');
    if (gs) { pal.guitarStyle = gs.dataset.palGs; persistPal(); drawPalette(); return; }
    const gw = e.target.closest('[data-pal-gw]');
    if (gw) { pal.guitarWhere = gw.dataset.palGw; persistPal(); drawPalette(); return; }

    const ss = e.target.closest('[data-pal-ss]');
    if (ss) { pal.stringSection = ss.dataset.palSs; persistPal(); drawPalette(); return; }
    const st = e.target.closest('[data-pal-st]');
    if (st) { pal.stringStyle = st.dataset.palSt; persistPal(); drawPalette(); return; }
    const sw = e.target.closest('[data-pal-sw]');
    if (sw) { pal.stringWhere = sw.dataset.palSw; persistPal(); drawPalette(); return; }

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
      const snap = snapshotState();
      const built = applyPaletteToSong(song, pal);
      setSlotInputs(built.slots);
      setValues(built.style, built.exclude, {
        palette: { ...pal },
        slots: built.slots,
        route: built.route,
        settings: { ...song.settings, family: built.family },
      });
      drawPreview();
      toast(t('Sonic blueprint applied to Style Box', 'تم تطبيق القالب الصوتي على صندوق الأسلوب'), 'ok', {
        label: t('Undo', 'تراجع'),
        onClick: () => restoreState(snap),
      });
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
  root.querySelector('#st-ai').addEventListener('click', () => openAiDraft(song, (res) => {
    const snap = snapshotState();
    setValues(res.style, mergeExclude(exEl.value, splitExclude(res.exclude)));
    if (res.slots) {
      setSlotInputs(res.slots);
      drawPreview(); saveSlots();
    }
    toast(t('AI draft applied', 'تم تطبيق المسودة'), 'ok', {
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
  let reqCtrl = null;
  const dlg = openModal({
    title: t('AI Style Box draft', 'مسودة صندوق الأسلوب بالذكاء'),
    wide: true,
    body: `
      <div class="field"><label for="ai-idea">${t('Describe the song (any language)', 'صِف الأغنية (بأي لغة)')}</label>
        <textarea class="textarea" id="ai-idea" rows="4" dir="auto" placeholder="${t('e.g. A late-night Kuwaiti or Egyptian love song, intimate close-miked vocal, jazzy piano and a violin solo in the middle…', 'مثلاً: أغنية حب كويتية أو مصرية ليلية، صوت حميمي قريب، بيانو جازي وصولو كمان في المنتصف…')}">${esc(song.notes || '')}</textarea></div>
      <div id="ai-out"></div>`,
    actions: [
      { label: t('Close', 'إغلاق') },
      { label: `${t('Generate', 'توليد')}`, kind: 'btn-ghost', onClick: async (d) => {
        const out = d.querySelector('#ai-out');
        const idea = d.querySelector('#ai-idea').value.trim();
        if (!idea) { toast(t('Describe the song first', 'صِف الأغنية أولاً'), 'err'); return true; }
        reqCtrl?.abort();
        reqCtrl = new AbortController();
        out.innerHTML = `<div class="row ai-wait"><span class="spinner"></span><span class="muted">${t('Drafting with Gemini…', 'جارٍ الكتابة عبر Gemini…')}</span></div>`;
        try {
          result = await draftStyle({ idea, route: song.route, voiceAttached: song.voiceAttached, instrumental: song.instrumental, karaoke: song.karaoke, signal: reqCtrl.signal });
          const res = analyzeStyle(result.style, result.exclude, styleLintCtx(song));
          out.innerHTML = `
            <div class="copy-block"><div class="copy-head"><span class="eyebrow">Style · ${num(result.style.length)} · ${t('score', 'النتيجة')} ${num(res.score)}</span></div><pre>${esc(result.style)}</pre></div>
            <div class="copy-block"><div class="copy-head"><span class="eyebrow">Exclude Styles</span></div><pre>${esc(result.exclude)}</pre></div>
            ${result.rationale ? `<p class="muted small">${esc(result.rationale)}</p>` : ''}`;
          d.querySelector('#modal-action-2')?.removeAttribute('disabled');
        } catch (err) {
          if (err.name === 'AbortError') return true;
          out.innerHTML = `<div class="finding lv-error"><span class="lv">${icon('x')}</span><span>${esc(err.message)}</span><span></span></div>`;
        }
        return true;
      } },
      { label: t('Apply', 'تطبيق'), kind: 'btn-primary', onClick: () => { if (result) onApply(result); else return true; } },
    ],
    onMount: (d) => d.querySelector('#modal-action-2')?.setAttribute('disabled', ''),
  });
  dlg.addEventListener('close', () => reqCtrl?.abort(), { once: true });
}
