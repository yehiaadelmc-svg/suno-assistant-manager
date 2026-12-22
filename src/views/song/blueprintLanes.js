// Pure HTML renderers for the 8 lanes & 3-proposal footer of the Studio Blueprint Architect.
import { t, L, num } from '../../i18n.js';
import { esc, icon } from '../../ui.js';
import { analyzeStyle } from '../../engine/styleLint.js';
import {
  GENRE_GROUPS, GENRE_PRESETS,
  GUITAR_KINDS, GUITAR_STYLES, STRING_SECTIONS, STRING_STYLES, PLAYER_PLACEMENTS,
  buildGuitarClause, buildStringsClause, checkPaletteCollision,
} from '../../engine/palettes.js';
import {
  ADAPTIVE_SPECTRAL_CLAUSES,
  TAXONOMY_GENRES, SUBGENRES_MAP, VOCAL_DIALECT_CONTEXTS,
  MOOD_OPTIONS, MOOD_RECOMMENDED_CAP, PERCEIVED_PULSES, ENERGY_ARC_PROSE,
  GOAL_USE_CASES, SONG_STRUCTURES,
  INSTRUMENT_OPTIONS, RECOMMENDED_INSTRUMENT_CAP, MINUS_ONE_BANNED_LEADS,
  PRODUCTION_STYLES, MIX_MASTER_OPTIONS,
  DRUM_DESIGNS, GROOVE_FEELS, BASS_LOW_END, SYNTH_KEYS_TEXTURES,
  HARMONY_COLORS_SAFE, ARRANGEMENT_FORMS, EAR_CANDY_OPTIONS, SPACE_DELAY_REVERB,
  VOCAL_TYPES, VOCAL_CHARACTERS, VOCAL_CHARACTER_CAP, VOCAL_EFFECTS,
  inferSpectralProfile, compileBlueprintProposals,
} from '../../engine/taxonomy.js';
import { styleLintCtx } from '../shared.js';

const slugId = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';

export function toggleCapped(arr = [], item, cap = 99) {
  const list = [...arr];
  const i = list.indexOf(item);
  if (i >= 0) {
    list.splice(i, 1);
    return { list, capped: false };
  }
  if (list.length >= cap) return { list, capped: true };
  list.push(item);
  return { list, capped: false };
}

export function visibleLanes(tier = 'expert') {
  const base = [
    { id: 'core', icon: 'bolt', en: 'Core', ar: 'الأساس' },
    { id: 'genre', icon: 'compass', en: 'Blueprints', ar: 'القوالب' },
    { id: 'guitar', icon: 'guitar', en: 'Guitars', ar: 'الجيتار' },
    { id: 'strings', icon: 'strings', en: 'Strings', ar: 'الوتريات' },
  ];
  if (tier === 'expert' || tier === 'pro') {
    base.push(
      { id: 'sound', icon: 'sliders', en: 'Sound & Mix', ar: 'الصوت والمزج' },
      { id: 'vocals', icon: 'mic', en: 'Vocals', ar: 'الغناء' },
    );
  }
  if (tier === 'pro') {
    base.push(
      { id: 'groove', icon: 'wave', en: 'Groove & Bass', ar: 'الإيقاع والباص' },
      { id: 'harmony', icon: 'layers', en: 'Harmony & Space', ar: 'الهارموني والفضاء' },
    );
  }
  return base;
}

export function renderChipPicker(items, selected = [], attrName, prefix, bannedSet = null) {
  return items.map((item, idx) => {
    const val = typeof item === 'string' ? item : item.value;
    const lbl = typeof item === 'string' ? item : L(item.label);
    const on = selected.includes(val);
    const blocked = bannedSet && bannedSet.has(val.toLowerCase());
    return `<button type="button" class="pal-pill ${on ? 'on' : ''} ${blocked ? 'is-banned' : ''}" data-${attrName}="${esc(val)}" id="${prefix}-${idx}-${slugId(val).slice(0, 18)}" ${blocked ? `disabled title="${t('Blocked in -1 Minus-One mode to protect 1–3 kHz vocal pocket', 'محظور في وضع المرافقة -1 لحماية جيب الغناء')}"` : ''}>${esc(lbl)}</button>`;
  }).join('');
}

export function renderLaneBody({ lane, song, bp, pal, genreGroup, syncRig, moodFilter, instFilter }) {
  const activePreset = GENRE_PRESETS.find((g) => g.id === pal.genre);
  const effRoute = activePreset ? activePreset.route : song.route;
  const gClause = buildGuitarClause(pal);
  const sClause = buildStringsClause(pal, effRoute, song.karaoke);
  const isMinusOne = Boolean(song.karaoke || bp.goal === 'Pure -1 Backing Track (Minus-One)');
  const isS2Cover = song.settings?.scenario === 'S2_COVER_FIDELITY';

  if (lane === 'core') {
    const subs = SUBGENRES_MAP[bp.genre] || [];
    const energyInfo = ENERGY_ARC_PROSE[bp.energy] || ENERGY_ARC_PROSE[5];
    const filteredMoods = moodFilter
      ? MOOD_OPTIONS.filter((m) => m.toLowerCase().includes(moodFilter.toLowerCase()))
      : MOOD_OPTIONS.slice(0, 26);

    return `
      <div class="bp-grid-3">
        <div class="field">
          <label for="bp-genre">${t('Genre (49 calibrated)', 'النوع الموسيقي (٤٩ نوعاً)')}</label>
          <select class="select" id="bp-genre">
            ${TAXONOMY_GENRES.map((g) => `<option value="${esc(g)}" ${bp.genre === g ? 'selected' : ''}>${esc(g)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="bp-subgenre">${t('Subgenre / studio anchor', 'النوع الفرعي / مشهد الاستوديو')}</label>
          ${subs.length
            ? `<select class="select" id="bp-subgenre">
                <option value="">${t('General / custom subgenre', 'عام / نوع فرعي مخصص')}</option>
                ${subs.map((sg) => `<option value="${esc(sg)}" ${bp.subgenre === sg ? 'selected' : ''}>${esc(sg)}</option>`).join('')}
              </select>`
            : `<input class="input" id="bp-subgenre" dir="ltr" value="${esc(bp.subgenre || '')}" placeholder="e.g. Acoustic Studio Ballad" />`}
        </div>
        <div class="field">
          <label for="bp-goal">${t('Goal / Use Case', 'الهدف / الاستخدام')}</label>
          <select class="select" id="bp-goal">
            ${GOAL_USE_CASES.map((g) => `<option value="${esc(g.value)}" ${bp.goal === g.value ? 'selected' : ''}>${esc(L(g.label))}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="pal-section">
        <span class="eyebrow">${t('Perceived Pulse (Zero Numeric BPM)', 'النبض المحسوس (بديل معاير خالٍ من أرقام BPM)')}</span>
        <div class="pal-pills">
          ${PERCEIVED_PULSES.map((p) => {
            const s2Block = isS2Cover && p.syncopatedBlocked;
            return `<button type="button" class="pal-pill ${bp.pulse === p.id ? 'on' : ''}" data-bp-pulse="${p.id}" id="bp-pulse-${p.id}" ${s2Block ? `disabled title="${t('Blocked in S2 Demo Cover Fidelity to prevent tempo drag', 'محجوب في وضع حفظ اللحن S2 لمنع تباطؤ السرعة')}"` : ''}>${esc(L(p.label))}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="bp-grid-2">
        <div class="field">
          <label for="bp-energy">
            <span>${t('Stepped Energy & Dynamic Arc (1–10)', 'قوس الطاقة والديناميكا المتدرج (١–١٠)')}</span>
            <output class="badge badge-amber mono" id="bp-energy-num">${num(bp.energy)} / ${num(10)}</output>
          </label>
          <input type="range" min="1" max="10" step="1" id="bp-energy" value="${bp.energy}" style="--p:${((bp.energy - 1) / 9) * 100}%" />
          <small class="faint mono" id="bp-energy-prose" dir="auto">${esc(t(energyInfo.prose, `${energyInfo.ar} — ${energyInfo.prose}`))}</small>
        </div>
        <div class="field">
          <label for="bp-structure">
            <span>${t('Song Structure (routes to Lyrics meta-tags)', 'هيكل الأغنية (يوجه وسوم الكلمات)')}</span>
            <button type="button" class="btn btn-xs" id="bp-send-structure">${icon('lyrics')}${t('Send skeleton to Lyrics', 'أرسل الهيكل للكلمات')}</button>
          </label>
          <select class="select" id="bp-structure">
            ${SONG_STRUCTURES.map((st) => `<option value="${st.id}" ${bp.structure === st.id ? 'selected' : ''}>${esc(L(st.label))}</option>`).join('')}
          </select>
          <input class="input" id="bp-era" aria-label="${t('Era and sonic signature notes', 'ملاحظات الحقبة والبصمة الصوتية')}" dir="ltr" value="${esc(bp.eraNotes || '')}" placeholder="${t('Era / sonic signature notes (artist-free, e.g. late-70s analog tape warmth)…', 'بصمة الحقبة بدون أسماء فنانين (مثلاً: دفء شريط السبعينيات التناظري)…')}" />
        </div>
      </div>

      <div class="pal-section">
        <div class="row-between">
          <span class="eyebrow">${t(`Mood / Emotion (recommended max ${num(MOOD_RECOMMENDED_CAP)} · active: ${num(bp.moods.length)})`, `المزاج والشعور (الموصى به حتى ${num(MOOD_RECOMMENDED_CAP)} · المختار: ${num(bp.moods.length)})`)}</span>
          <input class="input bp-mini-search" id="bp-mood-filter" aria-label="${t('Filter moods', 'تصفية المزاج')}" value="${esc(moodFilter)}" placeholder="${t('Filter 52 moods…', 'ابحث في ٥٢ مزاجاً…')}" />
        </div>
        <div class="pal-pills" id="bp-mood-list">
          ${renderChipPicker(filteredMoods, bp.moods, 'bp-mood', 'bp-mood')}
        </div>
      </div>`;
  }

  if (lane === 'genre') {
    const list = GENRE_PRESETS.filter((g) => genreGroup === 'all' || g.group === genreGroup);
    return `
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
  }

  if (lane === 'guitar') {
    const noG = pal.guitarKind === 'none';
    return `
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
  }

  if (lane === 'strings') {
    const noS = pal.stringSection === 'none';
    return `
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

  if (lane === 'sound') {
    const bannedSet = isMinusOne ? new Set(MINUS_ONE_BANNED_LEADS.map((x) => x.toLowerCase())) : null;
    const filteredInst = instFilter
      ? INSTRUMENT_OPTIONS.filter((x) => x.toLowerCase().includes(instFilter.toLowerCase()))
      : INSTRUMENT_OPTIONS.slice(0, 32);
    const effProf = inferSpectralProfile(bp, pal);

    return `
      <div class="bp-grid-2">
        <div class="field">
          <label for="bp-prod">${t('Studio Production Style (“Live Band” → “Acoustic Studio Band”)', 'أسلوب الإنتاج الاستوديوي')}</label>
          <select class="select" id="bp-prod">
            ${PRODUCTION_STYLES.map((ps) => `<option value="${esc(ps)}" ${bp.productionStyle === ps ? 'selected' : ''}>${esc(ps)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="bp-mix">${t('Mix / Master Character', 'طابع المزج والماسترنغ')}</label>
          <select class="select" id="bp-mix">
            ${MIX_MASTER_OPTIONS.map((mm) => `<option value="${esc(mm)}" ${bp.mixMaster === mm ? 'selected' : ''}>${esc(mm)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="pal-section">
        <span class="eyebrow">${t('Adaptive v6 Spectral Compensation Profile (counters 2–12 kHz roll-off)', 'ملف التعويض الطيفي التكيفي لـ v6 (يعالج انحدار 2–12 kHz)')}</span>
        <div class="bp-spectral-grid">
          ${Object.values(ADAPTIVE_SPECTRAL_CLAUSES).map((pr) => `
            <button type="button" class="pal-tile ${effProf === pr.id ? 'on' : ''}" data-bp-prof="${pr.id}" id="bp-prof-${pr.id}">
              <span class="pal-tile-top"><strong>${esc(L(pr.label))}</strong><span class="badge badge-amber" dir="ltr">${esc(pr.short)}</span></span>
              <small class="mono" dir="ltr">${esc(pr.clause)}</small>
            </button>`).join('')}
        </div>
      </div>

      <div class="pal-section">
        <div class="row-between">
          <span class="eyebrow">${t(`Additional Active Instruments (cap ${num(RECOMMENDED_INSTRUMENT_CAP)} · selected: ${num(bp.instruments.length)})`, `آلات نشطة إضافية (السقف ${num(RECOMMENDED_INSTRUMENT_CAP)} · المختار: ${num(bp.instruments.length)})`)}</span>
          <input class="input bp-mini-search" id="bp-inst-filter" aria-label="${t('Filter instruments', 'تصفية الآلات')}" value="${esc(instFilter)}" placeholder="${t('Search 84 instruments…', 'ابحث في ٨٤ آلة…')}" />
        </div>
        ${isMinusOne ? `<p class="faint small">${t('Minus-One (-1) guard active: 12 melodic solo lead instruments are locked out to keep 1–3 kHz open.', 'حاجز المرافقة (-1) مفعّل: تم حجب ١٢ آلة صولو لحنية لإبقاء جيب الغناء مفتوحاً.')}</p>` : ''}
        <div class="pal-pills" id="bp-inst-list">
          ${renderChipPicker(filteredInst, bp.instruments, 'bp-inst', 'bp-inst', bannedSet)}
        </div>
      </div>`;
  }

  if (lane === 'vocals') {
    return `
      <div class="bp-grid-2">
        <div class="field">
          <label for="bp-vtype">${t('Vocal Type (Strictly Gender-Neutral)', 'نوع الغناء (محايد تماماً بلا تحديد جنس)')}</label>
          <select class="select" id="bp-vtype">
            ${VOCAL_TYPES.map((vt) => `<option value="${vt.id}" ${bp.vocalType === vt.id ? 'selected' : ''}>${esc(L(vt.label))}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="bp-dialect">${t('Slot-4 Vocal Dialect Context (Firewall-guarded)', 'سياق اللهجة الغنائية في الخانة ٤ (مع عزل تلقائي)')}</label>
          <select class="select" id="bp-dialect">
            ${VOCAL_DIALECT_CONTEXTS.map((dc) => `<option value="${dc.id}" ${bp.dialectCtx === dc.id ? 'selected' : ''}>${esc(L(dc.label))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${t(`Vocal Character (max ${num(VOCAL_CHARACTER_CAP)} · active: ${num(bp.vocalChars.length)})`, `طابع الأداء الصوتي (بحد أقصى ${num(VOCAL_CHARACTER_CAP)} · المختار: ${num(bp.vocalChars.length)})`)}</span>
        <div class="pal-pills">${renderChipPicker(VOCAL_CHARACTERS, bp.vocalChars, 'bp-vchar', 'bp-vchar')}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${t('Studio Vocal Effects & Layers', 'مؤثرات وطبقات الغناء الاستوديوية')}</span>
        <div class="pal-pills">${renderChipPicker(VOCAL_EFFECTS, bp.vocalEffects, 'bp-vfx', 'bp-vfx')}</div>
      </div>`;
  }

  if (lane === 'groove') {
    return `
      <div class="pal-section">
        <span class="eyebrow">${t('Drum Design (Pro · max 2)', 'تصميم الطبول والإيقاع (Pro)')}</span>
        <div class="pal-pills">${renderChipPicker(DRUM_DESIGNS, bp.drums, 'bp-drum', 'bp-drum')}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${t('Groove Feel & Subdivision', 'إحساس الجيب والتقسيم الإيقاعي')}</span>
        <div class="pal-pills">${renderChipPicker(GROOVE_FEELS, bp.groove, 'bp-groove', 'bp-groove')}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${t('Bass & Low-End Lock', 'تصميم الباص وقفل الترددات الدنيا')}</span>
        <div class="pal-pills">${renderChipPicker(BASS_LOW_END, bp.bass, 'bp-bass', 'bp-bass')}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${t('Synth & Keys Texture', 'ملمس البيانو والسينث')}</span>
        <div class="pal-pills">${renderChipPicker(SYNTH_KEYS_TEXTURES, bp.keys, 'bp-keys', 'bp-keys')}</div>
      </div>`;
  }

  return `
    <div class="pal-section">
      <span class="eyebrow">${t('Quarter-Tone-Safe Harmony Color (Zero explicit Major/Minor/Maqam locks)', 'ألوان هارمونية آمنة لأرباع التون (بلا سلالم أو مقامات مقفلة)')}</span>
      <div class="pal-pills">${renderChipPicker(HARMONY_COLORS_SAFE, bp.harmony, 'bp-harm', 'bp-harm')}</div>
    </div>
    <div class="pal-section">
      <span class="eyebrow">${t('Arrangement Form & Payoff', 'بنية التوزيع والذروة')}</span>
      <div class="pal-pills">${renderChipPicker(ARRANGEMENT_FORMS, bp.form, 'bp-form', 'bp-form')}</div>
    </div>
    <div class="pal-section">
      <span class="eyebrow">${t('Ear-Candy & Turnaround Motifs', 'التفاصيل السمعية وحوارات الفواصل')}</span>
      <div class="pal-pills">${renderChipPicker(EAR_CANDY_OPTIONS, bp.earCandy, 'bp-candy', 'bp-candy')}</div>
    </div>
    <div class="pal-section">
      <span class="eyebrow">${t('Space, Delay & Room Depth', 'الفضاء المكاني والصدى المنضبط')}</span>
      <div class="pal-pills">${renderChipPicker(SPACE_DELAY_REVERB, bp.space, 'bp-space', 'bp-space')}</div>
    </div>`;
}

export function renderRackFooter({ song, bp, pal, showProposals }) {
  const activePreset = GENRE_PRESETS.find((g) => g.id === pal.genre);
  const gkObj = GUITAR_KINDS.find((g) => g.id === pal.guitarKind) || GUITAR_KINDS[0];
  const gsObj = GUITAR_STYLES.find((g) => g.id === pal.guitarStyle) || GUITAR_STYLES[0];
  const ssObj = STRING_SECTIONS.find((s) => s.id === pal.stringSection) || STRING_SECTIONS[0];
  const stObj = STRING_STYLES.find((s) => s.id === pal.stringStyle) || STRING_STYLES[0];
  const isMinusOne = Boolean(song.karaoke || bp.goal === 'Pure -1 Backing Track (Minus-One)');

  const collision = checkPaletteCollision(pal, isMinusOne);
  const proposals = compileBlueprintProposals(song, bp, pal);
  const sumGenre = bp.subgenre || bp.genre || (activePreset ? L(activePreset.name) : t('Custom genre', 'نوع مخصص'));
  const sumGuitar = gkObj.id === 'none' ? t('No guitar', 'بدون جيتار') : `${L(gkObj.name)} · ${L(gsObj.name)}`;
  const sumStrings = ssObj.id === 'none' ? t('No strings', 'بدون وتريات') : `${L(ssObj.name)} · ${L(stObj.name)}`;
  const effProfObj = ADAPTIVE_SPECTRAL_CLAUSES[inferSpectralProfile(bp, pal)] || ADAPTIVE_SPECTRAL_CLAUSES.profile_a_warm_acoustic;

  return `
    ${collision ? `<div class="finding lv-warn pal-warn"><span class="lv">${icon('alert')}</span><span>${esc(L(collision))}</span><span></span></div>` : ''}
    <div class="pal-foot-bar">
      <div class="chips pal-summary">
        <button type="button" class="chip on" data-lane="core" id="pal-sum-core">${icon('bolt')}<span>${esc(sumGenre)}</span></button>
        <button type="button" class="chip ${gkObj.id !== 'none' ? 'on' : ''}" data-lane="guitar" id="pal-sum-guitar">${icon('guitar')}<span>${esc(sumGuitar)}</span></button>
        <button type="button" class="chip ${ssObj.id !== 'none' ? 'on' : ''}" data-lane="strings" id="pal-sum-strings">${icon('strings')}<span>${esc(sumStrings)}</span></button>
        <span class="badge badge-amber" dir="ltr" title="${esc(effProfObj.clause)}">${esc(effProfObj.short)}</span>
      </div>
      <div class="row">
        <button type="button" class="btn btn-sm btn-ghost" id="bp-toggle-props">${icon('sparkle')}${showProposals ? t('Hide 3 proposals', 'إخفاء المقترحات الـ٣') : t('Show 3 proposals', 'عرض المقترحات الـ٣')}</button>
        ${activePreset?.libCat ? `<a class="btn btn-sm btn-ghost" href="#/library?cat=${activePreset.libCat}" id="pal-lib-cat">${icon('library')}${t('20 family prompts', '٢٠ أمراً من العائلة')}</a>` : ''}
        <button type="button" class="btn btn-sm btn-primary" id="pal-apply-all">${icon('check')}${t('Apply Proposal 1', 'طبّق المقترح ١')}</button>
      </div>
    </div>

    ${showProposals ? `
    <div class="bp-proposals" id="bp-proposals">
      ${proposals.map((pr, idx) => {
        const pRes = analyzeStyle(pr.style, pr.exclude, { ...styleLintCtx(song), route: pr.route });
        const profShort = ADAPTIVE_SPECTRAL_CLAUSES[pr.mixProfile]?.short || 'Profile A';
        return `
        <div class="bp-prop">
          <div class="bp-prop-head">
            <strong dir="auto">${esc(L(pr.title))}</strong>
            <div class="row">
              <span class="badge">${num(pr.style.length)} ${t('chars', 'حرف')}</span>
              <span class="badge badge-green">${t('Score', 'النتيجة')} ${num(pRes.score)}</span>
              <span class="badge badge-amber" dir="ltr">${esc(profShort)}</span>
              <button type="button" class="btn btn-xs btn-primary" data-apply-prop="${idx}" id="bp-apply-prop-${idx}">${icon('check')}${t('Apply', 'تطبيق')}</button>
            </div>
          </div>
          <p class="bp-prop-text mono" dir="ltr">${esc(pr.style)}</p>
        </div>`;
      }).join('')}
    </div>` : ''}`;
}
