import { patchSong } from '../../store.js';
import { t, L, num } from '../../i18n.js';
import { esc, icon, toast } from '../../ui.js';
import { MODELS, COSTS } from '../../engine/knowledge.js';
import { GOALS, FAMILIES, advise, nextLowLoad } from '../../engine/advisor.js';

const VARIETY = [
  { v: 0, en: 'Off', ar: 'مغلق' },
  { v: 1, en: 'Low', ar: 'منخفض' },
  { v: 2, en: 'Normal', ar: 'عادي' },
  { v: 3, en: 'High', ar: 'مرتفع' },
  { v: 4, en: 'Max', ar: 'أقصى' },
];

const mid = (r) => (r ? Math.round((r[0] + r[1]) / 2) : null);
const rangeTxt = (r) => (r ? `${num(r[0])}–${num(r[1])}%` : '—');

export function render(root, song) {
  const s = () => song.settings;

  root.innerHTML = `
  <div class="settings-layout">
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
          <div class="seg" id="man-variety">${VARIETY.map((x) => `<button type="button" data-var="${x.v}" id="man-var-${x.v}" class="${Number(s().variety) === x.v ? 'on' : ''}">${t(x.en, x.ar)}</button>`).join('')}</div></div>
        <div class="field"><span class="label">Max Mode</span>
          <label class="switch switch-field"><input type="checkbox" id="man-max" ${s().maxMode ? 'checked' : ''} /><span class="track"></span>${t('On', 'مفعّل')}</label>
          <p class="faint small" id="man-max-cost"></p></div>
        <div class="field"><label for="man-dur">${t('Custom Duration', 'المدة المخصصة')}</label>
          <input class="input mono" id="man-dur" value="${esc(s().duration || '')}" placeholder="4:15" inputmode="numeric" autocomplete="off" />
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
      ${s().goal === 'final' || s().goal === 'relay' ? `<p class="faint small rec-window">${icon('clock')}${w.active ? t('Low-load window is open right now — good time for the master render.', 'نافذة الحمل المنخفض مفتوحة الآن — وقت مناسب لتوليد الماستر.') : t(`Next low-load window opens ${w.start.toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' })}.`, `تفتح نافذة الحمل المنخفض التالية ${w.start.toLocaleString('ar-EG', { weekday: 'short', hour: 'numeric', minute: '2-digit' })}.`)}</p>` : ''}`;
    drawBands();
  };

  const drawBands = () => {
    const bands = { styleInf: rec?.style, weirdness: rec?.weird, audioInf: rec?.audio };
    Object.entries(bands).forEach(([k, r]) => {
      const el = q(`#band-${k}`);
      if (!r) { el.style.display = 'none'; return; }
      el.style.display = '';
      el.style.insetInlineStart = `${r[0]}%`;
      el.style.width = `${r[1] - r[0]}%`;
    });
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

    const warns = [];
    const W = (level, en, ar) => warns.push({ level, msg: t(en, ar) });
    if (Number(st.variety) > 0) W('warn', 'Variety above Off rewrites your Style Box behind the scenes and causes melodic drift in covers.', 'Variety فوق Off يعيد كتابة صندوق الأسلوب خلف الكواليس ويسبب انجراف اللحن في الأغلفة.');
    if (st.model === 'v6-mini' && st.goal !== 'draft') W('error', 'v6-mini is for prosody drafts only — never for a commercial final.', 'v6-mini لمسودات الوزن فقط — لا يُعتمد للإصدار النهائي.');
    if (st.model === 'v6-wild' && !st.duration) W('warn', 'v6-wild length is volatile (~50 s → ~7 min). Lock a Custom Duration and end the lyrics with [End].', 'مدة v6-wild متقلبة (~٥٠ ثانية ← ~٧ دقائق). اقفل Custom Duration واختم الكلمات بـ [End].');
    if (st.model === 'v6' && !st.duration && st.goal === 'final') W('info', 'v6 on Duration: Auto tends to drift slow — set a Custom Duration a little longer than your target.', 'v6 على Duration: Auto يميل للبطء — اضبط Custom Duration أطول قليلاً من هدفك.');
    if (st.duration && !/^\d{1,2}:\d{2}$/.test(st.duration.trim())) W('error', 'Duration must look like m:ss (e.g. 4:15).', 'يجب أن تكون المدة بصيغة د:ث (مثلاً 4:15).');
    if (st.duration && /^\d{1,2}:\d{2}$/.test(st.duration.trim())) {
      const [mm, ss] = st.duration.split(':').map(Number);
      if (mm * 60 + ss > 360) W('error', 'Custom Duration is capped at 6:00 (some web UIs stop at 5:00).', 'الحد الأقصى لـ Custom Duration هو 6:00 (بعض الواجهات تتوقف عند 5:00).');
    }
    if (song.voiceAttached && st.audioInf != null && st.audioInf < 75) W('warn', 'With a saved Voice, keep Audio Influence around 75–85% to stop drift.', 'مع بصمة Voice أبقِ Audio Influence بين 75–85٪ لمنع الانجراف.');
    if (st.weirdness > 90) W('warn', 'Weirdness above 90% usually collapses structure.', 'Weirdness فوق ٩٠٪ يفكك الهيكل غالباً.');
    if (song.karaoke && !st.maxMode) W('info', 'Minus-one beds benefit from Max Mode for a clean, open midrange.', 'مسارات المرافقة تستفيد من Max Mode لمنتصف ترددي نقي ومفتوح.');
    if (rec) {
      const out = (k, r) => r && st[k] != null && (st[k] < r[0] || st[k] > r[1]);
      if (out('styleInf', rec.style) || out('weirdness', rec.weird) || out('audioInf', rec.audio)) W('info', 'Some sliders sit outside the recommended band (shaded). That is fine if deliberate — change one variable per pass.', 'بعض المؤشرات خارج النطاق المقترح (المظلل). لا بأس إن كان متعمداً — غيّر متغيراً واحداً في كل تمريرة.');
    }
    q('#man-warn').innerHTML = warns.length
      ? `<div class="findings">${warns.map((w) => `<div class="finding lv-${w.level}"><span class="lv">${icon(w.level === 'error' ? 'x' : w.level === 'warn' ? 'alert' : 'info')}</span><span>${esc(w.msg)}</span><span></span></div>`).join('')}</div>`
      : `<div class="finding lv-pass"><span class="lv">${icon('check')}</span><span>${t('Settings are consistent with the algorithm.', 'الإعدادات متسقة مع الخوارزمية.')}</span><span></span></div>`;
  };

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
    q('#man-model').value = model;
    q('#man-max').checked = rec.maxMode;
    q('#man-dur').value = s().duration;
    q('#man-audio-on').checked = s().audioInf != null;
    root.querySelectorAll('#man-variety button').forEach((b) => b.classList.toggle('on', Number(b.dataset.var) === variety));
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
