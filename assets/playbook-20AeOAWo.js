import{Cn as e,F as t,P as n,R as r,Sn as i,V as a,W as o,_n as s,bn as c,et as l,hn as u,ln as d,lt as f,mn as p}from"./index-CzBRNmJx.js";var m=[{id:`fix`,icon:`scalpel`,en:`Fix a take`,ar:`أصلح نسخة`},{id:`tools`,icon:`layers`,en:`Derivative tools`,ar:`الأدوات الاشتقاقية`},{id:`models`,icon:`compass`,en:`Models & costs`,ar:`النماذج والتكلفة`},{id:`mastering`,icon:`wave`,en:`Export & master`,ar:`التصدير والماستر`}];function h(e,n){let r=m.some(e=>e.id===n.tab)?n.tab:`fix`;e.innerHTML=`
  <section class="view playbook">
    <header class="page-head">
      <div><p class="eyebrow">${o(`Version-improvement playbook`,`دليل تحسين النسخ`)}</p><h1>${o(`Playbook`,`دليل الإصلاح`)}</h1>
        <p class="lede">${o(`Diagnose before you spend. Each symptom maps to the first algorithmic move from the guide — change one variable per pass.`,`شخّص قبل أن تصرف. كل عرض يقابله أول تحرك خوارزمي من الدليل — غيّر متغيراً واحداً في كل تمريرة.`)}</p></div>
    </header>
    <nav class="tabs" id="pb-tabs" aria-label="${o(`Playbook sections`,`أقسام الدليل`)}">
      ${m.map(e=>`<a class="tab ${e.id===r?`active`:``}" href="#/playbook/${e.id}" id="pb-tab-${e.id}" data-tab-id="${e.id}">${t(e.icon)}<span>${o(e.en,e.ar)}</span></a>`).join(``)}
    </nav>
    <div id="pb-body"></div>
  </section>`;let i=e.querySelector(`#pb-body`),a=e.querySelector(`#pb-tabs`),s=``,c=(e,t={},n=!0)=>{let r=m.some(t=>t.id===e)?e:`fix`,o=`${r}:${t.s||``}`;if(o===s)return;s=o,a.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e.dataset.tabId===r));let c=a.querySelector(`.tab.active`);if(c&&a.scrollWidth>a.clientWidth){let e=a.getBoundingClientRect(),t=c.getBoundingClientRect();a.scrollBy({left:t.left+t.width/2-(e.left+e.width/2),behavior:n?`smooth`:`auto`})}({fix:g,tools:_,models:v,mastering:y})[r](i,t),n&&(i.classList.remove(`tab-panel-enter`),i.offsetWidth,i.classList.add(`tab-panel-enter`))};return c(r,n,!1),{kind:`playbook`,setTab:(e,t)=>c(e,t,!0),cleanup:()=>{}}}function g(e,i){let s=i.s&&c.some(e=>e.id===i.s)?i.s:c[0].id;e.innerHTML=`
  <div class="fix-layout">
    <div class="symptom-list" role="listbox" aria-label="${o(`Symptoms`,`الأعراض`)}" id="pb-symptoms">
      ${c.map(e=>`<button type="button" role="option" class="symptom" data-s="${e.id}" id="pb-sym-${e.id}">${t(e.icon)}<span>${n(r(e.title))}</span></button>`).join(``)}
    </div>
    <section class="card rx-card" id="pb-rx" aria-live="polite"></section>
  </div>`;let l=()=>{let i=c.find(e=>e.id===s);e.querySelectorAll(`.symptom`).forEach(e=>{let t=e.dataset.s===s;e.classList.toggle(`on`,t),e.setAttribute(`aria-selected`,t)}),e.querySelector(`#pb-rx`).innerHTML=`
      <p class="eyebrow">${o(`Symptom`,`العرض`)}</p>
      <h2 dir="auto">${n(r(i.title))}</h2>
      <ol class="rx-steps">${r(i.steps).map((e,t)=>`<li><span class="rx-n">${a(t+1)}</span><p>${n(e)}</p></li>`).join(``)}</ol>
      ${i.settings.length?`<div class="stack-sm"><span class="eyebrow">${o(`Settings to dial`,`الإعدادات المطلوبة`)}</span><div class="chips">${i.settings.map(e=>`<span class="chip chip-static mono">${n(e)}</span>`).join(``)}</div></div>`:``}
      <p class="faint small rx-rule">${t(`info`)}${o(`Golden rule: one variable per pass, and listen to both versions before editing the prompt.`,`القاعدة الذهبية: متغير واحد في كل تمريرة، واستمع للنسختين قبل تعديل النص.`)}</p>`};e.querySelector(`#pb-symptoms`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-s]`);n&&(s=n.dataset.s,l(),window.innerWidth<960&&e.querySelector(`#pb-rx`).scrollIntoView({behavior:`smooth`,block:`start`}))}),l()}function _(a){let s=e[0];a.innerHTML=`
  <div class="stack">
    <section class="card tool-finder" aria-labelledby="pb-q">
      <div class="card-head"><div><h2 id="pb-q">${t(`compass`)}${n(r(s.q))}</h2><p class="card-sub">${o(`Pick the outcome and the matching tool lights up below.`,`اختر النتيجة وستُضاء الأداة المطابقة بالأسفل.`)}</p></div></div>
      <div class="tool-answers" id="pb-answers">${s.options.map((e,t)=>`<button type="button" class="chip" data-tool="${e.tool}" id="pb-ans-${t}">${n(r(e.label))}</button>`).join(``)}</div>
    </section>
    <div class="tool-grid" id="pb-tools">
      ${i.map(e=>`<article class="card tool" data-id="${e.id}" id="pb-tool-${e.id}">
        <header class="row-between"><h3>${n(e.name)}</h3>${e.personas?`<span class="badge badge-green">${o(`Personas OK`,`Personas متاحة`)}</span>`:`<span class="badge">${o(`Personas locked`,`Personas مغلقة`)}</span>`}</header>
        <dl class="tool-dl">
          <div><dt>${o(`Input`,`المدخل`)}</dt><dd>${n(r(e.input))}</dd></div>
          <div><dt>${o(`Behavior`,`السلوك`)}</dt><dd>${n(r(e.behavior))}</dd></div>
          <div><dt>${o(`Reach for it when`,`استخدمه عندما`)}</dt><dd>${n(r(e.when))}</dd></div>
        </dl>
      </article>`).join(``)}
    </div>
  </div>`,a.querySelector(`#pb-answers`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-tool]`);t&&(a.querySelectorAll(`#pb-answers .chip`).forEach(e=>e.classList.toggle(`on`,e===t)),a.querySelectorAll(`.tool`).forEach(e=>{e.classList.toggle(`is-pick`,e.dataset.id===t.dataset.tool),e.classList.toggle(`is-dim`,e.dataset.id!==t.dataset.tool)}),a.querySelector(`#pb-tool-${t.dataset.tool}`).scrollIntoView({behavior:`smooth`,block:`nearest`}))})}function v(e){e.innerHTML=`
  <div class="stack">
    <div class="model-grid">
      ${Object.values(u).map(e=>`<article class="card model">
        <header><p class="eyebrow mono">${n(e.codename)}</p><h3>${n(e.name)}</h3><p class="model-role">${n(r(e.role))}</p></header>
        <dl class="tool-dl">
          <div><dt>${o(`Best for`,`الأفضل لـ`)}</dt><dd>${n(r(e.best))}</dd></div>
          <div><dt>${o(`Watch out`,`انتبه`)}</dt><dd>${n(r(e.watch))}</dd></div>
          <div><dt>Variety</dt><dd class="mono">${n(e.varietyDefault)}</dd></div>
        </dl>
      </article>`).join(``)}
    </div>
    <div class="grid-2">
      <section class="card" aria-labelledby="pb-cost">
        <div class="card-head"><h2 id="pb-cost">${t(`credits`)}${o(`What a press costs`,`تكلفة الضغطة`)}</h2></div>
        <table class="table"><tbody>
          <tr><td>${o(`Standard press (2 versions)`,`ضغطة عادية (نسختان)`)}</td><td class="mono num-cell">${a(d.press)}</td></tr>
          <tr><td>${o(`Max Mode press (2 versions)`,`ضغطة Max Mode (نسختان)`)}</td><td class="mono num-cell">${a(d.pressMax)}</td></tr>
          <tr><td>${o(`Custom Model training`,`تدريب نموذج مخصص`)}</td><td class="mono num-cell">${a(d.customModel)}</td></tr>
          <tr><td>${o(`Suno MCP analysis & alignment`,`تحليل ومحاذاة Suno MCP`)}</td><td class="mono num-cell">${o(`free`,`مجاني`)}</td></tr>
          <tr><td>${o(`Studio 2.0 WAV / stems export`,`تصدير WAV / ستيمات من Studio 2.0`)}</td><td class="mono num-cell">${o(`outside cap`,`خارج السقف`)}</td></tr>
        </tbody></table>
      </section>
      <section class="card" aria-labelledby="pb-plans">
        <div class="card-head"><h2 id="pb-plans">${t(`layers`)}${o(`Plans`,`الخطط`)}</h2></div>
        <table class="table"><thead><tr><th>${o(`Plan`,`الخطة`)}</th><th>${o(`Credits / mo`,`أرصدة / شهر`)}</th><th>${o(`Downloads`,`تنزيلات`)}</th><th>${o(`Presses`,`ضغطات`)}</th></tr></thead><tbody>
          ${Object.values(s).map(e=>`<tr><td><b>${e.label}</b></td><td class="mono">${a(e.credits)}</td><td class="mono">${a(e.downloads)}</td><td class="mono">${a(Math.floor(e.credits/d.press))} / ${a(Math.floor(e.credits/d.pressMax))} Max</td></tr>`).join(``)}
        </tbody></table>
      </section>
    </div>
  </div>`}function y(e){let i=Array.isArray(l().masteringDone)?[...l().masteringDone]:[];e.innerHTML=`
  <div class="grid-2 master-grid">
    <section class="card" aria-labelledby="pb-export">
      <div class="card-head"><h2 id="pb-export">${t(`download`)}${o(`Studio 2.0 export`,`التصدير من Studio 2.0`)}</h2></div>
      <ol class="ritual">
        <li>${o(`Comp the best phrases from Take Lanes; check timing with Shift-C.`,`ادمج أفضل الجمل من Take Lanes وافحص التوقيت بـ Shift-C.`)}</li>
        <li>${o(`Export 32-bit WAV or up to 12 stems — Studio exports sit outside the monthly download cap.`,`صدّر 32-bit WAV أو حتى ١٢ ستيم — تصدير Studio خارج سقف التنزيل الشهري.`)}</li>
        <li>${o(`Use Split from Mix to remove a guide vocal for -1 beds.`,`استخدم Split from Mix لحذف الغناء الإرشادي في مسارات المرافقة.`)}</li>
      </ol>
      <div class="targets">
        <div><span class="eyebrow">${o(`Integrated`,`الجهارة`)}</span><b class="mono">−14.0 LUFS</b><small class="faint">±0.5</small></div>
        <div><span class="eyebrow">${o(`True peak`,`القمة الحقيقية`)}</span><b class="mono">≤ −1.0 dBTP</b><small class="faint">8× oversampling</small></div>
      </div>
    </section>
    <section class="card" aria-labelledby="pb-chain">
      <div class="card-head"><div><h2 id="pb-chain">${t(`sliders`)}${o(`Mastering chain`,`سلسلة الماسترنغ`)}</h2><p class="card-sub">${o(`Tick as you go — saved in this browser.`,`علّم أثناء العمل — يُحفظ في هذا المتصفح.`)}</p></div>
        <button class="btn btn-xs btn-ghost" id="pb-chain-reset" type="button">${o(`Reset`,`إعادة`)}</button></div>
      <ol class="pipeline chain">
        ${p.map((e,a)=>`<li class="${i.includes(a)?`done`:``}"><label class="pipe-check"><input type="checkbox" data-i="${a}" id="pb-chain-${a}" ${i.includes(a)?`checked`:``} /><span class="pipe-box">${t(`check`)}</span></label><div><p>${n(r(e))}</p></div></li>`).join(``)}
      </ol>
    </section>
  </div>`;let a=()=>f(e=>{e.masteringDone=i},`mastering`);e.querySelectorAll(`[data-i]`).forEach(e=>e.addEventListener(`change`,e=>{let t=Number(e.target.dataset.i);i=e.target.checked?[...new Set([...i,t])]:i.filter(e=>e!==t),e.target.closest(`li`).classList.toggle(`done`,e.target.checked),a()})),e.querySelector(`#pb-chain-reset`).addEventListener(`click`,()=>{i=[],a(),y(e)})}export{h as render};