import{F as e,Ht as t,It as n,M as r,Nt as i,Ot as a,Pt as o,R as s,V as c,Vt as l,Z as u,j as d,ot as f,zt as p}from"./index-WiVp3dQv.js";var m=[{id:`fix`,icon:`scalpel`,en:`Fix a take`,ar:`أصلح نسخة`},{id:`tools`,icon:`layers`,en:`Derivative tools`,ar:`الأدوات الاشتقاقية`},{id:`models`,icon:`compass`,en:`Models & costs`,ar:`النماذج والتكلفة`},{id:`mastering`,icon:`wave`,en:`Export & master`,ar:`التصدير والماستر`}];function h(e,t){let n=m.some(e=>e.id===t.tab)?t.tab:`fix`;e.innerHTML=`
  <section class="view playbook">
    <header class="page-head">
      <div><p class="eyebrow">${c(`Version-improvement playbook`,`دليل تحسين النسخ`)}</p><h1>${c(`Playbook`,`دليل الإصلاح`)}</h1>
        <p class="lede">${c(`Diagnose before you spend. Each symptom maps to the first algorithmic move from the guide — change one variable per pass.`,`شخّص قبل أن تصرف. كل عرض يقابله أول تحرك خوارزمي من الدليل — غيّر متغيراً واحداً في كل تمريرة.`)}</p></div>
    </header>
    <nav class="tabs" id="pb-tabs" aria-label="${c(`Playbook sections`,`أقسام الدليل`)}">
      ${m.map(e=>`<a class="tab ${e.id===n?`active`:``}" href="#/playbook/${e.id}" id="pb-tab-${e.id}" data-tab-id="${e.id}">${r(e.icon)}<span>${c(e.en,e.ar)}</span></a>`).join(``)}
    </nav>
    <div id="pb-body"></div>
  </section>`;let i=e.querySelector(`#pb-body`),a=e.querySelector(`#pb-tabs`),o=``,s=(e,t={},n=!0)=>{let r=m.some(t=>t.id===e)?e:`fix`,s=`${r}:${t.s||``}`;if(s===o)return;o=s,a.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e.dataset.tabId===r));let c=a.querySelector(`.tab.active`);if(c&&a.scrollWidth>a.clientWidth){let e=a.getBoundingClientRect(),t=c.getBoundingClientRect();a.scrollBy({left:t.left+t.width/2-(e.left+e.width/2),behavior:n?`smooth`:`auto`})}({fix:g,tools:_,models:v,mastering:y})[r](i,t),n&&(i.classList.remove(`tab-panel-enter`),i.offsetWidth,i.classList.add(`tab-panel-enter`))};return s(n,t,!1),{kind:`playbook`,setTab:(e,t)=>s(e,t,!0),cleanup:()=>{}}}function g(t,n){let i=n.s&&p.some(e=>e.id===n.s)?n.s:p[0].id;t.innerHTML=`
  <div class="fix-layout">
    <div class="symptom-list" role="listbox" aria-label="${c(`Symptoms`,`الأعراض`)}" id="pb-symptoms">
      ${p.map(t=>`<button type="button" role="option" class="symptom" data-s="${t.id}" id="pb-sym-${t.id}">${r(t.icon)}<span>${d(e(t.title))}</span></button>`).join(``)}
    </div>
    <section class="card rx-card" id="pb-rx" aria-live="polite"></section>
  </div>`;let a=()=>{let n=p.find(e=>e.id===i);t.querySelectorAll(`.symptom`).forEach(e=>{let t=e.dataset.s===i;e.classList.toggle(`on`,t),e.setAttribute(`aria-selected`,t)}),t.querySelector(`#pb-rx`).innerHTML=`
      <p class="eyebrow">${c(`Symptom`,`العرض`)}</p>
      <h2 dir="auto">${d(e(n.title))}</h2>
      <ol class="rx-steps">${e(n.steps).map((e,t)=>`<li><span class="rx-n">${s(t+1)}</span><p>${d(e)}</p></li>`).join(``)}</ol>
      ${n.settings.length?`<div class="stack-sm"><span class="eyebrow">${c(`Settings to dial`,`الإعدادات المطلوبة`)}</span><div class="chips">${n.settings.map(e=>`<span class="chip chip-static mono">${d(e)}</span>`).join(``)}</div></div>`:``}
      <p class="faint small rx-rule">${r(`info`)}${c(`Golden rule: one variable per pass, and listen to both versions before editing the prompt.`,`القاعدة الذهبية: متغير واحد في كل تمريرة، واستمع للنسختين قبل تعديل النص.`)}</p>`};t.querySelector(`#pb-symptoms`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-s]`);n&&(i=n.dataset.s,a(),window.innerWidth<960&&t.querySelector(`#pb-rx`).scrollIntoView({behavior:`smooth`,block:`start`}))}),a()}function _(n){let i=t[0];n.innerHTML=`
  <div class="stack">
    <section class="card tool-finder" aria-labelledby="pb-q">
      <div class="card-head"><div><h2 id="pb-q">${r(`compass`)}${d(e(i.q))}</h2><p class="card-sub">${c(`Pick the outcome and the matching tool lights up below.`,`اختر النتيجة وستُضاء الأداة المطابقة بالأسفل.`)}</p></div></div>
      <div class="tool-answers" id="pb-answers">${i.options.map((t,n)=>`<button type="button" class="chip" data-tool="${t.tool}" id="pb-ans-${n}">${d(e(t.label))}</button>`).join(``)}</div>
    </section>
    <div class="tool-grid" id="pb-tools">
      ${l.map(t=>`<article class="card tool" data-id="${t.id}" id="pb-tool-${t.id}">
        <header class="row-between"><h3>${d(t.name)}</h3>${t.personas?`<span class="badge badge-green">${c(`Personas OK`,`Personas متاحة`)}</span>`:`<span class="badge">${c(`Personas locked`,`Personas مغلقة`)}</span>`}</header>
        <dl class="tool-dl">
          <div><dt>${c(`Input`,`المدخل`)}</dt><dd>${d(e(t.input))}</dd></div>
          <div><dt>${c(`Behavior`,`السلوك`)}</dt><dd>${d(e(t.behavior))}</dd></div>
          <div><dt>${c(`Reach for it when`,`استخدمه عندما`)}</dt><dd>${d(e(t.when))}</dd></div>
        </dl>
      </article>`).join(``)}
    </div>
  </div>`,n.querySelector(`#pb-answers`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-tool]`);t&&(n.querySelectorAll(`#pb-answers .chip`).forEach(e=>e.classList.toggle(`on`,e===t)),n.querySelectorAll(`.tool`).forEach(e=>{e.classList.toggle(`is-pick`,e.dataset.id===t.dataset.tool),e.classList.toggle(`is-dim`,e.dataset.id!==t.dataset.tool)}),n.querySelector(`#pb-tool-${t.dataset.tool}`).scrollIntoView({behavior:`smooth`,block:`nearest`}))})}function v(t){t.innerHTML=`
  <div class="stack">
    <div class="model-grid">
      ${Object.values(o).map(t=>`<article class="card model">
        <header><p class="eyebrow mono">${d(t.codename)}</p><h3>${d(t.name)}</h3><p class="model-role">${d(e(t.role))}</p></header>
        <dl class="tool-dl">
          <div><dt>${c(`Best for`,`الأفضل لـ`)}</dt><dd>${d(e(t.best))}</dd></div>
          <div><dt>${c(`Watch out`,`انتبه`)}</dt><dd>${d(e(t.watch))}</dd></div>
          <div><dt>Variety</dt><dd class="mono">${d(t.varietyDefault)}</dd></div>
        </dl>
      </article>`).join(``)}
    </div>
    <div class="grid-2">
      <section class="card" aria-labelledby="pb-cost">
        <div class="card-head"><h2 id="pb-cost">${r(`credits`)}${c(`What a press costs`,`تكلفة الضغطة`)}</h2></div>
        <table class="table"><tbody>
          <tr><td>${c(`Standard press (2 versions)`,`ضغطة عادية (نسختان)`)}</td><td class="mono num-cell">${s(a.press)}</td></tr>
          <tr><td>${c(`Max Mode press (2 versions)`,`ضغطة Max Mode (نسختان)`)}</td><td class="mono num-cell">${s(a.pressMax)}</td></tr>
          <tr><td>${c(`Custom Model training`,`تدريب نموذج مخصص`)}</td><td class="mono num-cell">${s(a.customModel)}</td></tr>
          <tr><td>${c(`Suno MCP analysis & alignment`,`تحليل ومحاذاة Suno MCP`)}</td><td class="mono num-cell">${c(`free`,`مجاني`)}</td></tr>
          <tr><td>${c(`Studio 2.0 WAV / stems export`,`تصدير WAV / ستيمات من Studio 2.0`)}</td><td class="mono num-cell">${c(`outside cap`,`خارج السقف`)}</td></tr>
        </tbody></table>
      </section>
      <section class="card" aria-labelledby="pb-plans">
        <div class="card-head"><h2 id="pb-plans">${r(`layers`)}${c(`Plans`,`الخطط`)}</h2></div>
        <table class="table"><thead><tr><th>${c(`Plan`,`الخطة`)}</th><th>${c(`Credits / mo`,`أرصدة / شهر`)}</th><th>${c(`Downloads`,`تنزيلات`)}</th><th>${c(`Presses`,`ضغطات`)}</th></tr></thead><tbody>
          ${Object.values(n).map(e=>`<tr><td><b>${e.label}</b></td><td class="mono">${s(e.credits)}</td><td class="mono">${s(e.downloads)}</td><td class="mono">${s(Math.floor(e.credits/a.press))} / ${s(Math.floor(e.credits/a.pressMax))} Max</td></tr>`).join(``)}
        </tbody></table>
      </section>
    </div>
  </div>`}function y(t){let n=Array.isArray(u().masteringDone)?[...u().masteringDone]:[];t.innerHTML=`
  <div class="grid-2 master-grid">
    <section class="card" aria-labelledby="pb-export">
      <div class="card-head"><h2 id="pb-export">${r(`download`)}${c(`Studio 2.0 export`,`التصدير من Studio 2.0`)}</h2></div>
      <ol class="ritual">
        <li>${c(`Comp the best phrases from Take Lanes; check timing with Shift-C.`,`ادمج أفضل الجمل من Take Lanes وافحص التوقيت بـ Shift-C.`)}</li>
        <li>${c(`Export 32-bit WAV or up to 12 stems — Studio exports sit outside the monthly download cap.`,`صدّر 32-bit WAV أو حتى ١٢ ستيم — تصدير Studio خارج سقف التنزيل الشهري.`)}</li>
        <li>${c(`Use Split from Mix to remove a guide vocal for -1 beds.`,`استخدم Split from Mix لحذف الغناء الإرشادي في مسارات المرافقة.`)}</li>
      </ol>
      <div class="targets">
        <div><span class="eyebrow">${c(`Integrated`,`الجهارة`)}</span><b class="mono">−14.0 LUFS</b><small class="faint">±0.5</small></div>
        <div><span class="eyebrow">${c(`True peak`,`القمة الحقيقية`)}</span><b class="mono">≤ −1.0 dBTP</b><small class="faint">8× oversampling</small></div>
      </div>
    </section>
    <section class="card" aria-labelledby="pb-chain">
      <div class="card-head"><div><h2 id="pb-chain">${r(`sliders`)}${c(`Mastering chain`,`سلسلة الماسترنغ`)}</h2><p class="card-sub">${c(`Tick as you go — saved in this browser.`,`علّم أثناء العمل — يُحفظ في هذا المتصفح.`)}</p></div>
        <button class="btn btn-xs btn-ghost" id="pb-chain-reset" type="button">${c(`Reset`,`إعادة`)}</button></div>
      <ol class="pipeline chain">
        ${i.map((t,i)=>`<li class="${n.includes(i)?`done`:``}"><label class="pipe-check"><input type="checkbox" data-i="${i}" id="pb-chain-${i}" ${n.includes(i)?`checked`:``} /><span class="pipe-box">${r(`check`)}</span></label><div><p>${d(e(t))}</p></div></li>`).join(``)}
      </ol>
    </section>
  </div>`;let a=()=>f(e=>{e.masteringDone=n},`mastering`);t.querySelectorAll(`[data-i]`).forEach(e=>e.addEventListener(`change`,e=>{let t=Number(e.target.dataset.i);n=e.target.checked?[...new Set([...n,t])]:n.filter(e=>e!==t),e.target.closest(`li`).classList.toggle(`done`,e.target.checked),a()})),t.querySelector(`#pb-chain-reset`).addEventListener(`click`,()=>{n=[],a(),y(t)})}export{h as render};