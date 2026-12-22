import { patchSong } from '../../store.js';
import { t, L, num, locale } from '../../i18n.js';
import { esc, icon, toast } from '../../ui.js';
import { MODELS, COSTS, VARIETY_TIERS } from '../../engine/knowledge.js';
import {
  GOALS, FAMILIES, SETTINGS_MATRIX, scenarioToSettingsPatch, advise, nextLowLoad, lintSettings,
} from '../../engine/advisor.js';
import { mergeExclude, splitExclude } from '../../engine/styleLint.js';
import { renderFindings } from '../shared.js';

const mid = (r) => (r ? Math.round((r[0] + r[1]) / 2) : null);
const rangeTxt = (r) => (r ? `${num(r[0])}–${num(r[1])}%` : '—');

export function render(root, song) {
  const s = () => song.settings;

  root.innerHTML = `
  <div class="settings-layout">
    <section class="card matrix-card" id="matrix-card" aria-labelledby="mat-h">
      <div class="card-head">
        <div>
          <h2 id="mat-h">${icon('bolt')}${t('Calibrated Suno v6 Settings Matrix (S1–S10)', 'مصفوفة إعدادات Suno v6 المعايرة (S1–S10)')}</h2>
          <p class="card-sub">${t('Click any scenario to dial its exact calibrated model, Variety Off (0) lock, and slider bands.', 'اضغط أي سيناريو لضبط النموذج وبوابة Variety = Off (0) ونطاقات المؤشرات المعايرة فوراً.')}</p>
        </div>
        <span class="badge badge-amber">${t('Variety locked: Off (0)', 'Variety مقفول: Off (0)')}</span>
      </div>
      <div class="matrix-grid" id="matrix-grid">
        ${SETTINGS_MATRIX.map((sc) => {
          const on = s().scenario === sc.id;
          return `
          <button type="button" class="pal-tile matrix-tile ${on ? 'on' : ''}" data-scenario="${sc.id}" id="sc-tile-${sc.id}">
            <span class="pal-tile-top">
              <strong dir="auto"><span class="mono amber-txt">${esc(sc.code)}</span> · ${esc(L(sc.label))}</strong>
              <span class="badge">${esc(sc.model)}</span>
            </span>
            <span class="matrix-specs mono">
              <span>Style ${rangeTxt(sc.styleBand)}</span>
              <span>Weird ${rangeTxt(sc.weirdBand)}</span>
              ${sc.audioBand ? `<span>Audio ${rangeTxt(sc.audioBand)}</span>` : ''}
            </span>
            <small dir="auto">${esc(L(sc.rule))}</small>
          </button>`;
        }).join('')}
      </div>
    </section>

    <section class="card advisor-card" aria-labelledby="adv-h">
      <div class="card-head"><div><h2 id="adv-h">${icon('compass')}${t('What are you making?', 'ماذا تصنع؟')}</h2><p class="card-sub">${t('The advisor maps your goal to the guide’s model, gate and slider rules.', 'يحوّل المستشار هدفك إلى قواعد النموذج والبوابات والمؤشرات من الدليل.')}</p></div></div>
      <div class="goal-grid" role="radiogroup" aria-label="${t('Production goal', 'هدف الإنتاج')}">
        ${GOALS.map((g) => `<label class="goal-opt"><input type="radio" name="adv-goal" value="${g.id}" id="adv-goal-${g.id}" ${s().goal === g.id ? 'checked' : ''} /><span><b>${esc(L(g.label))}</b><small>${esc(L(g.desc))}</small></span></label>`).join('')}
      </div>
      <div class="field"><span class="label">${t('Sound family', 'عائلة الصوت')}</span>
        <div class="seg seg-wrap" id="adv-family">${FAMILIES.map((f) => `<button type="button" data-fam="${f.id}" id="adv-fam-${f.id}" class="${s().family === f.id ? 'on' : ''}" title="${esc(L(f.hint))}">${esc(L(f.label))}</button>`).join('')}</div>
        <p class="faint small" id="adv-fam-hint"></p>
      </div>
      <div class="grid-2">
        <div class="field"><label for="adv-min">${t('Target length', 'المدة المستهدفة')} <output id="adv-min-out" class="mono"></output></label>
          <input type="range" id="adv-min" min="1.5" max="6" step="0.25" value="${s().minutes}" /></div>
        <div class="field adv-div"><span class="label">${t('Interpretation', 'التفسير')}</span>
          <label class="switch"><input type="checkbox" id="adv-divergent" ${s().divergent ? 'checked' : ''} /><span class="track"></span>${t('Deliberately divergent reading', 'قراءة متعمدة مغايرة')}</label></div>
      </div>
    </section>

    <section class="card rec-card" aria-labelledby="rec-h" aria-live="polite">
      <div class="card-head"><div><h2 id="rec-h">${icon('sparkle')}${t('Recommended setup', 'الإعداد المقترح')}</h2><p class="card-sub" id="rec-sub"></p></div>
        <button class="btn btn-sm btn-primary" id="rec-apply" type="button">${icon('check')}${t('Apply to song', 'طبّق على الأغنية')}</button></div>
      <div id="rec-body"></div>
    </section>

    <section class="card manual-card" aria-labelledby="man-h">
      <div class="card-head"><div><h2 id="man-h">${icon('sliders')}${t('Your Suno settings', 'إعدادات Suno الخاصة بك')}</h2><p class="card-sub">${t('Exactly what you will set in Custom Mode — saved with the song and snapshotted on every logged take.', 'ما ستضبطه حرفياً في Custom Mode — يُحفظ مع الأغنية ويُلتقط مع كل نسخة مسجلة.')}</p></div></div>
      <div class="manual-grid">
        <div class="field"><label for="man-model">${t('Model', 'النموذج')}</label>
          <select class="select" id="man-model">${Object.values(MODELS).map((m) => `<option value="${m.id}" ${s().model === m.id ? 'selected' : ''}>${esc(m.name)} — ${esc(L(m.role))}</option>`).join('')}</select>
          <p class="faint small" id="man-model-note"></p></div>
        <div class="field"><span class="label">Variety</span>
          <div class="seg" id="man-variety">${VARIETY_TIERS.map((x) => `<button type="button" data-var="${x.v}" id="man-var-${x.v}" class="${Number(s().variety) === x.v ? 'on' : ''}">${t(x.en, x.ar)}</button>`).join('')}</div></div>
        <div class="field"><span class="label">Max Mode</span>
          <label class="switch switch-field"><input type="checkbox" id="man-max" ${s().maxMode ? 'checked' : ''} /><span class="track"></span>${t('On', 'مفعّل')}</label>
          <p class="faint small" id="man-max-cost"></p></div>
        <div class="field"><label for="man-dur">${t('Custom Duration (+15s buffer)', 'المدة المخصصة (+١٥ ثانية)')}</label>
          <input class="input mono" id="man-dur" value="${esc(s().duration || '')}" placeholder="3:45" inputmode="numeric" autocomplete="off" />
          <p class="faint small">${t('m:ss · leave empty for Auto', 'د:ث · اتركه فارغاً للوضع التلقائي')}</p></div>
      </div>
      <div class="slider-stack">
        ${[['styleInf', 'Style Influence', 'تأثير الأسلوب'], ['weirdness', 'Weirdness', 'الغرابة Weirdness'], ['audioInf', 'Audio Influence', 'تأثير الصوت Audio']].map(([k, en, ar]) => `
        <div class="slider-row" data-k="${k}">
          <div class="row-between"><label for="man-${k}">${t(en, ar)}</label>
            <div class="row">${k === 'audioInf' ? `<label class="switch small"><input type="checkbox" id="man-audio-on" ${s().audioInf != null ? 'checked' : ''} /><span class="track"></span>${t('Uses audio', 'يستخدم صوتاً')}</label>` : ''}<output class="mono" id="man-${k}-out"></output></div></div>
          <div class="slider-track-wrap"><span class="rec-band" id="band-${k}"></span><input type="range" min="0" max="100" step="1" id="man-${k}" value="${s()[k] ?? 50}" /></div>
        </div>`).join('')}
      </div>
      <div id="man-warn" class="stack-sm"></div>
    </section>
  </div>`;

  const q = (sel) => root.querySelector(sel);
  const save = (fn) => patchSong(song.id, (x) => { x.settings = { ...x.settings }; fn(x.settings); });

  let rec = null;
  const drawRec = () => {
    rec = advise({ goal: s().goal, family: s().family, minutes: Number(s().minutes), divergent: s().divergent });
    const fam = FAMILIES.find((f) => f.id === s().family);
    q('#adv-fam-hint').textContent = fam ? L(fam.hint) : '';
    q('#adv-min-out').textContent = `${Math.floor(s().minutes)}:${String(Math.round((s().minutes % 1) * 60)).padStart(2, '0')}`;
    const pMin = ((s().minutes - 1.5) / 4.5) * 100;
    q('#adv-min').style.setProperty('--p', `${pMin}%`);
    const w = nextLowLoad();
    const goal = GOALS.find((g) => g.id === s().goal);
    q('#rec-sub').textContent = `${L(goal?.label)} · ${L(fam?.label)}`;
    q('#rec-body').innerHTML = `
      <dl class="rec-grid">
        <div><dt>${t('Model', 'النموذج')}</dt><dd>${esc(rec.model)}</dd></div>
        <div><dt>Variety</dt><dd class="${rec.variety.startsWith('Off') ? '' : 'yellow'}">${esc(rec.variety)}</dd></div>
        <div><dt>Max Mode</dt><dd class="${rec.maxMode ? 'green' : ''}">${rec.maxMode ? t('On', 'مفعّل') : t('Off', 'مغلق')}</dd></div>
        <div><dt>${t('Style', 'الأسلوب')}</dt><dd>${rangeTxt(rec.style)}</dd></div>
        <div><dt>Weirdness</dt><dd>${rangeTxt(rec.weird)}</dd></div>
        <div><dt>Audio</dt><dd>${rangeTxt(rec.audio)}</dd></div>
        <div><dt>${t('Duration', 'المدة')}</dt><dd>${rec.duration ? esc(rec.duration) : t('Auto', 'تلقائي')}</dd></div>
        <div><dt>${t('Instrumental', 'موسيقى فقط')}</dt><dd>${rec.instrumental ? t('On', 'مفعّل') : t('Off', 'مغلق')}</dd></div>
      </dl>
      <div class="rec-cost"><span class="cost-num">${num(rec.cost)}</span><span><b>${t('credits per attempt', 'رصيد لكل محاولة')}</b><small class="faint">${esc(L(rec.costNote))}</small></span></div>
      ${rec.steps.length ? `<ol class="relay">${rec.steps.map((st) => `<li><strong>${esc(L(st.title))}</strong><div class="chips">${st.settings.map((x) => `<span class="chip chip-static mono">${esc(x)}</span>`).join('')}</div></li>`).join('')}</ol>` : ''}
      ${rec.warnings.length ? `<div class="findings">${rec.warnings.map((x) => `<div class="finding lv-warn"><span class="lv">${icon('alert')}</span><span>${esc(L(x))}</span><span></span></div>`).join('')}</div>` : ''}
      ${rec.notes.length ? `<ul class="rec-notes">${rec.notes.map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul>` : ''}
      ${s().goal === 'final' || s().goal === 'relay' ? `<p class="faint small rec-window">${icon('clock')}${w.active ? t('Low-load window is open right now — good time for the master render.', 'نافذة الحمل المنخفض مفتوحة الآن — وقت مناسب لتوليد الماستر.') : (() => { const when = w.start.toLocaleString(locale(), { weekday: 'short', hour: 'numeric', minute: '2-digit' }); return t(`Next low-load window opens ${when}.`, `تفتح نافذة الحمل المنخفض التالية ${when}.`); })()}</p>` : ''}`;
    drawBands();
  };

  const drawBands = () => {
    const sc = SETTINGS_MATRIX.find((x) => x.id === s().scenario);
    const bands = {
      styleInf: sc?.styleBand || rec?.style,
      weirdness: sc?.weirdBand || rec?.weird,
      audioInf: sc?.audioBand || rec?.audio,
    };
    Object.entries(bands).forEach(([k, r]) => {
      const el = q(`#band-${k}`);
      if (!r) { el.style.display = 'none'; return; }
      el.style.display = '';
      el.style.insetInlineStart = `${r[0]}%`;
      el.style.width = `${r[1] - r[0]}%`;
    });
  };

  const syncManualDom = () => {
    const st = s();
    q('#man-model').value = st.model;
    q('#man-max').checked = Boolean(st.maxMode);
    q('#man-dur').value = st.duration || '';
    q('#man-audio-on').checked = st.audioInf != null;
    root.querySelectorAll('#man-variety button').forEach((b) => b.classList.toggle('on', Number(b.dataset.var) === Number(st.variety)));
    root.querySelectorAll('input[name="adv-goal"]').forEach((r) => { r.checked = r.value === st.goal; });
    root.querySelectorAll('#matrix-grid [data-scenario]').forEach((b) => b.classList.toggle('on', b.dataset.scenario === st.scenario));
  };

  const drawManual = () => {
    const st = s();
    ['styleInf', 'weirdness', 'audioInf'].forEach((k) => {
      const input = q(`#man-${k}`);
      const off = k === 'audioInf' && st.audioInf == null;
      input.disabled = off;
      const v = off ? 0 : Number(st[k] ?? 50);
      input.value = v;
      input.style.setProperty('--p', `${v}%`);
      q(`#man-${k}-out`).textContent = off ? '—' : `${num(v)}%`;
      input.closest('.slider-row').classList.toggle('is-off', off);
    });
    const m = MODELS[st.model];
    q('#man-model-note').textContent = m ? `${L(m.best)} ${L(m.watch)}` : '';
    q('#man-max-cost').textContent = `${num(st.maxMode ? COSTS.pressMax : COSTS.press)} ${t('credits / press', 'رصيد / ضغطة')}`;

    const warns = lintSettings(song, rec);
    q('#man-warn').innerHTML = warns.length
      ? renderFindings(warns, { showPass: false })
      : `<div class="finding lv-pass"><span class="lv">${icon('check')}</span><span>${t('Settings are consistent with the calibrated v6 matrix.', 'الإعدادات متسقة مع مصفوفة v6 المعايرة.')}</span><span></span></div>`;
  };

  // S1–S10 Matrix click handler
  q('#matrix-grid').addEventListener('click', (e) => {
    const tile = e.target.closest('[data-scenario]');
    if (!tile) return;
    const prevSnap = {
      settings: { ...s() },
      exclude: song.exclude,
      instrumental: song.instrumental,
      karaoke: song.karaoke,
    };
    const sc = SETTINGS_MATRIX.find((x) => x.id === tile.dataset.scenario);
    if (!sc) return;
    const patch = scenarioToSettingsPatch(sc.id, Number(s().minutes || 3.5));
    const nextExclude = patch.excludeLock
      ? mergeExclude(song.exclude, splitExclude(patch.excludeLock))
      : song.exclude;
    patchSong(song.id, {
      settings: { ...s(), ...patch },
      exclude: nextExclude,
      ...(sc.id === 'S9_MINUS_ONE' ? { instrumental: true, karaoke: true } : {}),
    });
    syncManualDom();
    drawRec();
    drawManual();
    q('.manual-card').classList.remove('flash'); void q('.manual-card').offsetWidth; q('.manual-card').classList.add('flash');
    toast(t(`Dialed ${sc.code} · ${L(sc.label)}`, `تم ضبط ${sc.code} · ${L(sc.label)}`), 'ok', {
      label: t('Undo', 'تراجع'),
      onClick: () => {
        patchSong(song.id, prevSnap);
        syncManualDom();
        drawRec();
        drawManual();
      },
    });
  });

  // Advisor inputs
  root.querySelectorAll('input[name="adv-goal"]').forEach((r) => r.addEventListener('change', (e) => { save((x) => { x.goal = e.target.value; }); drawRec(); drawManual(); }));
  q('#adv-family').addEventListener('click', (e) => {
    const b = e.target.closest('[data-fam]');
    if (!b) return;
    save((x) => { x.family = b.dataset.fam; });
    root.querySelectorAll('#adv-family button').forEach((x) => x.classList.toggle('on', x === b));
    drawRec(); drawManual();
  });
  q('#adv-min').addEventListener('input', (e) => { save((x) => { x.minutes = Number(e.target.value); }); drawRec(); });
  q('#adv-divergent').addEventListener('change', (e) => { save((x) => { x.divergent = e.target.checked; }); drawRec(); });

  q('#rec-apply').addEventListener('click', () => {
    const model = rec.model.includes('→') ? 'v6-wild' : rec.model;
    const variety = rec.variety.startsWith('Off') ? 0 : 3;
    save((x) => {
      x.model = model; x.variety = variety; x.maxMode = rec.maxMode;
      x.styleInf = mid(rec.style); x.weirdness = mid(rec.weird); x.audioInf = mid(rec.audio);
      x.duration = rec.duration || '';
    });
    if (rec.instrumental && !song.instrumental) patchSong(song.id, { instrumental: true });
    syncManualDom();
    drawManual();
    q('.manual-card').classList.remove('flash'); void q('.manual-card').offsetWidth; q('.manual-card').classList.add('flash');
    toast(t('Recommended settings applied', 'تم تطبيق الإعدادات المقترحة'));
  });

  // Manual editor
  q('#man-model').addEventListener('change', (e) => { save((x) => { x.model = e.target.value; }); drawManual(); });
  q('#man-variety').addEventListener('click', (e) => {
    const b = e.target.closest('[data-var]');
    if (!b) return;
    save((x) => { x.variety = Number(b.dataset.var); });
    root.querySelectorAll('#man-variety button').forEach((x) => x.classList.toggle('on', x === b));
    drawManual();
  });
  q('#man-max').addEventListener('change', (e) => { save((x) => { x.maxMode = e.target.checked; }); drawManual(); });
  q('#man-dur').addEventListener('input', (e) => { save((x) => { x.duration = e.target.value.trim(); }); drawManual(); });
  ['styleInf', 'weirdness', 'audioInf'].forEach((k) => q(`#man-${k}`).addEventListener('input', (e) => {
    const v = Number(e.target.value);
    e.target.style.setProperty('--p', `${v}%`);
    q(`#man-${k}-out`).textContent = `${num(v)}%`;
    save((x) => { x[k] = v; });
    clearTimeout(e.target._w); e.target._w = setTimeout(drawManual, 200);
  }));
  q('#man-audio-on').addEventListener('change', (e) => { save((x) => { x.audioInf = e.target.checked ? (mid(rec?.audio) ?? 60) : null; }); drawManual(); });

  drawRec();
  drawManual();
}
