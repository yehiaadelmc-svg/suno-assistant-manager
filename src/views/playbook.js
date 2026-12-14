import { getState, update } from '../store.js';
import { t, L, num } from '../i18n.js';
import { esc, icon } from '../ui.js';
import { SYMPTOMS, TOOLS, TOOL_QUESTIONS, MODELS, MASTERING_CHAIN, COSTS, PLANS } from '../engine/knowledge.js';

const TABS = [
  { id: 'fix', icon: 'scalpel', en: 'Fix a take', ar: 'أصلح نسخة' },
  { id: 'tools', icon: 'layers', en: 'Derivative tools', ar: 'الأدوات الاشتقاقية' },
  { id: 'models', icon: 'compass', en: 'Models & costs', ar: 'النماذج والتكلفة' },
  { id: 'mastering', icon: 'wave', en: 'Export & master', ar: 'التصدير والماستر' },
];

export function render(root, params) {
  const initialTab = TABS.some((x) => x.id === params.tab) ? params.tab : 'fix';
  root.innerHTML = `
  <section class="view playbook">
    <header class="page-head">
      <div><p class="eyebrow">${t('Version-improvement playbook', 'دليل تحسين النسخ')}</p><h1>${t('Playbook', 'دليل الإصلاح')}</h1>
        <p class="lede">${t('Diagnose before you spend. Each symptom maps to the first algorithmic move from the guide — change one variable per pass.', 'شخّص قبل أن تصرف. كل عرض يقابله أول تحرك خوارزمي من الدليل — غيّر متغيراً واحداً في كل تمريرة.')}</p></div>
    </header>
    <nav class="tabs" id="pb-tabs" aria-label="${t('Playbook sections', 'أقسام الدليل')}">
      ${TABS.map((x) => `<a class="tab ${x.id === initialTab ? 'active' : ''}" href="#/playbook/${x.id}" id="pb-tab-${x.id}" data-tab-id="${x.id}">${icon(x.icon)}<span>${t(x.en, x.ar)}</span></a>`).join('')}
    </nav>
    <div id="pb-body"></div>
  </section>`;

  const body = root.querySelector('#pb-body');
  const navEl = root.querySelector('#pb-tabs');
  let currentKey = '';

  const setTab = (rawTab, nextParams = {}, animate = true) => {
    const tab = TABS.some((x) => x.id === rawTab) ? rawTab : 'fix';
    const key = `${tab}:${nextParams.s || ''}`;
    if (key === currentKey) return;
    currentKey = key;
    navEl.querySelectorAll('.tab').forEach((a) => a.classList.toggle('active', a.dataset.tabId === tab));
    const act = navEl.querySelector('.tab.active');
    if (act && navEl.scrollWidth > navEl.clientWidth) {
      const tr = navEl.getBoundingClientRect();
      const ar = act.getBoundingClientRect();
      navEl.scrollBy({ left: ar.left + ar.width / 2 - (tr.left + tr.width / 2), behavior: animate ? 'smooth' : 'auto' });
    }
    ({ fix: renderFix, tools: renderTools, models: renderModels, mastering: renderMastering })[tab](body, nextParams);
    if (animate) {
      body.classList.remove('tab-panel-enter');
      void body.offsetWidth;
      body.classList.add('tab-panel-enter');
    }
  };

  setTab(initialTab, params, false);
  return { kind: 'playbook', setTab: (nextTab, nextParams) => setTab(nextTab, nextParams, true), cleanup: () => {} };
}

function renderFix(root, params) {
  let current = params.s && SYMPTOMS.some((s) => s.id === params.s) ? params.s : SYMPTOMS[0].id;
  root.innerHTML = `
  <div class="fix-layout">
    <div class="symptom-list" role="listbox" aria-label="${t('Symptoms', 'الأعراض')}" id="pb-symptoms">
      ${SYMPTOMS.map((s) => `<button type="button" role="option" class="symptom" data-s="${s.id}" id="pb-sym-${s.id}">${icon(s.icon)}<span>${esc(L(s.title))}</span></button>`).join('')}
    </div>
    <section class="card rx-card" id="pb-rx" aria-live="polite"></section>
  </div>`;
  const draw = () => {
    const s = SYMPTOMS.find((x) => x.id === current);
    root.querySelectorAll('.symptom').forEach((b) => { const on = b.dataset.s === current; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    root.querySelector('#pb-rx').innerHTML = `
      <p class="eyebrow">${t('Symptom', 'العرض')}</p>
      <h2 dir="auto">${esc(L(s.title))}</h2>
      <ol class="rx-steps">${L(s.steps).map((x, i) => `<li><span class="rx-n">${num(i + 1)}</span><p>${esc(x)}</p></li>`).join('')}</ol>
      ${s.settings.length ? `<div class="stack-sm"><span class="eyebrow">${t('Settings to dial', 'الإعدادات المطلوبة')}</span><div class="chips">${s.settings.map((x) => `<span class="chip chip-static mono">${esc(x)}</span>`).join('')}</div></div>` : ''}
      <p class="faint small rx-rule">${icon('info')}${t('Golden rule: one variable per pass, and listen to both versions before editing the prompt.', 'القاعدة الذهبية: متغير واحد في كل تمريرة، واستمع للنسختين قبل تعديل النص.')}</p>`;
  };
  root.querySelector('#pb-symptoms').addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]');
    if (!b) return;
    current = b.dataset.s;
    draw();
    if (window.innerWidth < 960) root.querySelector('#pb-rx').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  draw();
}

function renderTools(root) {
  const qn = TOOL_QUESTIONS[0];
  root.innerHTML = `
  <div class="stack">
    <section class="card tool-finder" aria-labelledby="pb-q">
      <div class="card-head"><div><h2 id="pb-q">${icon('compass')}${esc(L(qn.q))}</h2><p class="card-sub">${t('Pick the outcome and the matching tool lights up below.', 'اختر النتيجة وستُضاء الأداة المطابقة بالأسفل.')}</p></div></div>
      <div class="tool-answers" id="pb-answers">${qn.options.map((o, i) => `<button type="button" class="chip" data-tool="${o.tool}" id="pb-ans-${i}">${esc(L(o.label))}</button>`).join('')}</div>
    </section>
    <div class="tool-grid" id="pb-tools">
      ${TOOLS.map((tl) => `<article class="card tool" data-id="${tl.id}" id="pb-tool-${tl.id}">
        <header class="row-between"><h3>${esc(tl.name)}</h3>${tl.personas ? `<span class="badge badge-green">${t('Personas OK', 'Personas متاحة')}</span>` : `<span class="badge">${t('Personas locked', 'Personas مغلقة')}</span>`}</header>
        <dl class="tool-dl">
          <div><dt>${t('Input', 'المدخل')}</dt><dd>${esc(L(tl.input))}</dd></div>
          <div><dt>${t('Behavior', 'السلوك')}</dt><dd>${esc(L(tl.behavior))}</dd></div>
          <div><dt>${t('Reach for it when', 'استخدمه عندما')}</dt><dd>${esc(L(tl.when))}</dd></div>
        </dl>
      </article>`).join('')}
    </div>
  </div>`;
  root.querySelector('#pb-answers').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tool]');
    if (!b) return;
    root.querySelectorAll('#pb-answers .chip').forEach((x) => x.classList.toggle('on', x === b));
    root.querySelectorAll('.tool').forEach((x) => { x.classList.toggle('is-pick', x.dataset.id === b.dataset.tool); x.classList.toggle('is-dim', x.dataset.id !== b.dataset.tool); });
    root.querySelector(`#pb-tool-${b.dataset.tool}`).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function renderModels(root) {
  root.innerHTML = `
  <div class="stack">
    <div class="model-grid">
      ${Object.values(MODELS).map((m) => `<article class="card model">
        <header><p class="eyebrow mono">${esc(m.codename)}</p><h3>${esc(m.name)}</h3><p class="model-role">${esc(L(m.role))}</p></header>
        <dl class="tool-dl">
          <div><dt>${t('Best for', 'الأفضل لـ')}</dt><dd>${esc(L(m.best))}</dd></div>
          <div><dt>${t('Watch out', 'انتبه')}</dt><dd>${esc(L(m.watch))}</dd></div>
          <div><dt>Variety</dt><dd class="mono">${esc(m.varietyDefault)}</dd></div>
        </dl>
      </article>`).join('')}
    </div>
    <div class="grid-2">
      <section class="card" aria-labelledby="pb-cost">
        <div class="card-head"><h2 id="pb-cost">${icon('credits')}${t('What a press costs', 'تكلفة الضغطة')}</h2></div>
        <table class="table"><tbody>
          <tr><td>${t('Standard press (2 versions)', 'ضغطة عادية (نسختان)')}</td><td class="mono num-cell">${num(COSTS.press)}</td></tr>
          <tr><td>${t('Max Mode press (2 versions)', 'ضغطة Max Mode (نسختان)')}</td><td class="mono num-cell">${num(COSTS.pressMax)}</td></tr>
          <tr><td>${t('Custom Model training', 'تدريب نموذج مخصص')}</td><td class="mono num-cell">${num(COSTS.customModel)}</td></tr>
          <tr><td>${t('Suno MCP analysis & alignment', 'تحليل ومحاذاة Suno MCP')}</td><td class="mono num-cell">${t('free', 'مجاني')}</td></tr>
          <tr><td>${t('Studio 2.0 WAV / stems export', 'تصدير WAV / ستيمات من Studio 2.0')}</td><td class="mono num-cell">${t('outside cap', 'خارج السقف')}</td></tr>
        </tbody></table>
      </section>
      <section class="card" aria-labelledby="pb-plans">
        <div class="card-head"><h2 id="pb-plans">${icon('layers')}${t('Plans', 'الخطط')}</h2></div>
        <table class="table"><thead><tr><th>${t('Plan', 'الخطة')}</th><th>${t('Credits / mo', 'أرصدة / شهر')}</th><th>${t('Downloads', 'تنزيلات')}</th><th>${t('Presses', 'ضغطات')}</th></tr></thead><tbody>
          ${Object.values(PLANS).map((p) => `<tr><td><b>${p.label}</b></td><td class="mono">${num(p.credits)}</td><td class="mono">${num(p.downloads)}</td><td class="mono">${num(Math.floor(p.credits / COSTS.press))} / ${num(Math.floor(p.credits / COSTS.pressMax))} Max</td></tr>`).join('')}
        </tbody></table>
      </section>
    </div>
  </div>`;
}

function renderMastering(root) {
  let done = Array.isArray(getState().masteringDone) ? [...getState().masteringDone] : [];
  root.innerHTML = `
  <div class="grid-2 master-grid">
    <section class="card" aria-labelledby="pb-export">
      <div class="card-head"><h2 id="pb-export">${icon('download')}${t('Studio 2.0 export', 'التصدير من Studio 2.0')}</h2></div>
      <ol class="ritual">
        <li>${t('Comp the best phrases from Take Lanes; check timing with Shift-C.', 'ادمج أفضل الجمل من Take Lanes وافحص التوقيت بـ Shift-C.')}</li>
        <li>${t('Export 32-bit WAV or up to 12 stems — Studio exports sit outside the monthly download cap.', 'صدّر 32-bit WAV أو حتى ١٢ ستيم — تصدير Studio خارج سقف التنزيل الشهري.')}</li>
        <li>${t('Use Split from Mix to remove a guide vocal for -1 beds.', 'استخدم Split from Mix لحذف الغناء الإرشادي في مسارات المرافقة.')}</li>
      </ol>
      <div class="targets">
        <div><span class="eyebrow">${t('Integrated', 'الجهارة')}</span><b class="mono">−14.0 LUFS</b><small class="faint">±0.5</small></div>
        <div><span class="eyebrow">${t('True peak', 'القمة الحقيقية')}</span><b class="mono">≤ −1.0 dBTP</b><small class="faint">8× oversampling</small></div>
      </div>
    </section>
    <section class="card" aria-labelledby="pb-chain">
      <div class="card-head"><div><h2 id="pb-chain">${icon('sliders')}${t('Mastering chain', 'سلسلة الماسترنغ')}</h2><p class="card-sub">${t('Tick as you go — saved in this browser.', 'علّم أثناء العمل — يُحفظ في هذا المتصفح.')}</p></div>
        <button class="btn btn-xs btn-ghost" id="pb-chain-reset" type="button">${t('Reset', 'إعادة')}</button></div>
      <ol class="pipeline chain">
        ${MASTERING_CHAIN.map((m, i) => `<li class="${done.includes(i) ? 'done' : ''}"><label class="pipe-check"><input type="checkbox" data-i="${i}" id="pb-chain-${i}" ${done.includes(i) ? 'checked' : ''} /><span class="pipe-box">${icon('check')}</span></label><div><p>${esc(L(m))}</p></div></li>`).join('')}
      </ol>
    </section>
  </div>`;
  const save = () => update((s) => { s.masteringDone = done; }, 'mastering');
  root.querySelectorAll('[data-i]').forEach((c) => c.addEventListener('change', (e) => {
    const i = Number(e.target.dataset.i);
    done = e.target.checked ? [...new Set([...done, i])] : done.filter((x) => x !== i);
    e.target.closest('li').classList.toggle('done', e.target.checked);
    save();
  }));
  root.querySelector('#pb-chain-reset').addEventListener('click', () => { done = []; save(); renderMastering(root); });
}
