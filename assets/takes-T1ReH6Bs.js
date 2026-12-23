import{A as e,B as t,F as n,G as r,H as i,I as a,K as o,L as s,M as c,P as l,R as u,V as d,W as f,Y as p,bn as m,et as h,hn as g,ln as _,rt as v}from"./index-CzBRNmJx.js";var y=[{id:`pending`,en:`Pending`,ar:`قيد التقييم`},{id:`keep`,en:`Keep`,ar:`اعتماد`},{id:`fix`,en:`Fix`,ar:`إصلاح`},{id:`discard`,en:`Discard`,ar:`استبعاد`}],b=/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;function x(o,_,x){o.innerHTML=`
  <div class="takes-layout">
    <section class="card takes-summary" aria-labelledby="tk-h">
      <div class="card-head"><div><h2 id="tk-h">${n(`takes`)}${f(`Takes`,`النسخ`)}</h2><p class="card-sub">${f(`Every press returns two versions. Log both, judge them by ear, and let the playbook tell you the first move.`,`كل ضغطة تُرجع نسختين. سجّلهما وقيّمهما بالأذن، ودع دليل الإصلاح يحدد أول خطوة.`)}</p></div>
        <button class="btn btn-primary" id="tk-log" type="button">${n(`plus`)}${f(`Log a press`,`سجّل ضغطة`)}</button></div>
      <dl class="tk-stats" id="tk-stats"></dl>
    </section>
    <div id="tk-list" class="take-list"></div>
  </div>`;let C=o.querySelector(`#tk-list`),w=()=>{let e=h().ledger.filter(e=>e.songId===_.id&&e.kind!==`download`).reduce((e,t)=>e+(t.credits||0),0),t=h().ledger.filter(e=>e.songId===_.id&&e.kind===`download`).length,n=_.versions.filter(e=>e.verdict===`keep`).length,r=_.versions.filter(e=>e.rating),i=r.length?r.reduce((e,t)=>e+t.rating,0)/r.length:0;o.querySelector(`#tk-stats`).innerHTML=`
      <div><dt>${f(`Takes`,`النسخ`)}</dt><dd>${d(_.versions.length)}</dd></div>
      <div><dt>${f(`Kept`,`المعتمدة`)}</dt><dd class="${n?`green`:``}">${d(n)}</dd></div>
      <div><dt>${f(`Avg rating`,`متوسط التقييم`)}</dt><dd>${i?d(i,{maximumFractionDigits:1}):`—`}</dd></div>
      <div><dt>${f(`Credits spent`,`الأرصدة المصروفة`)}</dt><dd>${d(e)}</dd></div>
      <div><dt>${f(`Downloads`,`التنزيلات`)}</dt><dd>${d(t)}</dd></div>`},T=()=>{w(),x.refreshBadges(),_.versions.length?C.innerHTML=_.versions.map(e=>{let r=m.find(t=>t.id===e.symptom),a=e.snapshot||{};return`<article class="card take verdict-${l(e.verdict)}" data-v="${l(e.id)}">
        <header class="take-head">
          <div class="take-id">
            <span class="take-letter">${l((e.label||`?`).slice(0,2))}</span>
            <div><strong>${l(e.label||f(`Take`,`نسخة`))}</strong>
              <p class="faint small">${i(e.createdAt)} · ${new Date(e.createdAt).toLocaleString(t(),{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`})}</p></div>
          </div>
          <div class="row take-badges">
            <span class="badge">${l(g[e.model]?.name||e.model)}</span>
            ${e.maxMode?`<span class="badge badge-amber">Max</span>`:``}
            ${a.styleInf==null?``:`<span class="badge mono">S ${l(a.styleInf)}</span>`}
            ${a.weirdness==null?``:`<span class="badge mono">W ${l(a.weirdness)}</span>`}
            ${a.audioInf==null?``:`<span class="badge mono">A ${l(a.audioInf)}</span>`}
            ${e.sunoId?`<a class="btn btn-xs btn-ghost" href="https://suno.com/song/${l(e.sunoId)}" target="_blank" rel="noopener" id="tk-open-${l(e.id)}">${n(`external`)}Suno</a>`:``}
          </div>
        </header>
        <div class="take-controls">
          <div class="stars" role="radiogroup" aria-label="${f(`Rating`,`التقييم`)}">${[1,2,3,4,5].map(t=>`<button type="button" data-rate="${t}" class="${e.rating>=t?`on`:``}" aria-label="${t}" id="tk-rate-${l(e.id)}-${t}">${n(`star`)}</button>`).join(``)}</div>
          <div class="seg seg-sm">${y.map(t=>`<button type="button" data-verdict="${t.id}" class="${e.verdict===t.id?`on`:``} vd-${t.id}" id="tk-vd-${l(e.id)}-${t.id}">${f(t.en,t.ar)}</button>`).join(``)}</div>
        </div>
        <div class="take-body">
          <div class="field"><label for="tk-sym-${l(e.id)}">${f(`What’s wrong? (diagnose)`,`ما المشكلة؟ (تشخيص)`)}</label>
            <select class="select" id="tk-sym-${l(e.id)}" data-symptom>
              <option value="">${f(`— Nothing / not diagnosed —`,`— لا شيء / بلا تشخيص —`)}</option>
              ${m.map(t=>`<option value="${t.id}" ${e.symptom===t.id?`selected`:``}>${l(u(t.title))}</option>`).join(``)}
            </select></div>
          <div class="field"><label for="tk-notes-${l(e.id)}">${f(`Listening notes`,`ملاحظات الاستماع`)}</label>
            <textarea class="textarea" rows="2" id="tk-notes-${l(e.id)}" data-notes dir="auto" placeholder="${f(`0:45 vocal drifts… chorus lands hard…`,`0:45 الصوت ينجرف… اللازمة قوية…`)}">${l(e.notes||``)}</textarea></div>
        </div>
        ${r?`<div class="rx">
          <div class="rx-head">${n(r.icon)}<b>${f(`First algorithmic move`,`أول خطوة خوارزمية`)}</b></div>
          <ol>${u(r.steps).map(e=>`<li>${l(e)}</li>`).join(``)}</ol>
          ${r.settings.length?`<div class="chips">${r.settings.map(e=>`<span class="chip chip-static mono">${l(e)}</span>`).join(``)}</div>`:``}
        </div>`:``}
        <footer class="take-foot">
          <button class="btn btn-xs btn-ghost" data-act="dl" type="button" id="tk-dl-${l(e.id)}">${n(`download`)}${f(`Log download`,`سجّل تنزيلاً`)}</button>
          <button class="btn btn-xs btn-ghost" data-act="id" type="button" id="tk-link-${l(e.id)}">${n(`edit`)}${e.sunoId?f(`Edit link`,`عدّل الرابط`):f(`Add Suno link`,`أضف رابط Suno`)}</button>
          <span class="spacer"></span>
          <button class="icon-btn" data-act="del" type="button" id="tk-del-${l(e.id)}" title="${f(`Delete take`,`حذف النسخة`)}">${n(`trash`)}</button>
        </footer>
      </article>`}).join(``):C.innerHTML=`<div class="card empty">${n(`wave`)}<h3>${f(`No takes logged yet`,`لا توجد نسخ مسجلة بعد`)}</h3><p class="muted">${f(`After you press Create in Suno, log the press here. Paste the song link to jump back to it later.`,`بعد الضغط على Create في Suno سجّل الضغطة هنا. الصق رابط الأغنية للعودة إليها لاحقاً.`)}</p></div>`},E=c((e,t)=>v(_.id,e,{notes:t}),300);C.addEventListener(`click`,async t=>{let n=t.target.closest(`[data-v]`);if(!n)return;let i=n.dataset.v,o=t.target.closest(`[data-rate]`);if(o){let e=_.versions.find(e=>e.id===i),t=Number(o.dataset.rate);v(_.id,i,{rating:e.rating===t?0:t}),T();return}let c=t.target.closest(`[data-verdict]`);if(c){v(_.id,i,{verdict:c.dataset.verdict}),c.dataset.verdict===`keep`&&s(f(`Marked as keeper — next: surgery or Studio 2.0 export`,`تم الاعتماد — التالي: الجراحة أو التصدير عبر Studio 2.0`)),T();return}let u=t.target.closest(`[data-act]`);if(u){if(u.dataset.act===`dl`&&(r({kind:`download`,songId:_.id,versionId:i,credits:0,note:_.title}),s(f(`Download logged against your monthly cap`,`تم تسجيل التنزيل ضمن الحد الشهري`)),w()),u.dataset.act===`id`){let e=_.versions.find(e=>e.id===i);a({title:f(`Suno song link`,`رابط أغنية Suno`),body:`<div class="field"><label for="tk-id-input">${f(`Paste the song URL or ID`,`الصق رابط الأغنية أو المعرّف`)}</label><input class="input mono" id="tk-id-input" value="${l(e.sunoId)}" placeholder="https://suno.com/song/…" autocomplete="off" /></div>`,actions:[{label:f(`Cancel`,`إلغاء`)},{label:f(`Save`,`حفظ`),kind:`btn-primary`,onClick:e=>{let t=e.querySelector(`#tk-id-input`).value.trim(),n=t.match(b)?.[0]||``;if(t&&!n)return s(f(`That does not look like a Suno song link`,`هذا لا يبدو رابط أغنية Suno`),`err`),!0;v(_.id,i,{sunoId:n}),T()}}],onMount:e=>e.querySelector(`#tk-id-input`).focus()})}u.dataset.act===`del`&&await e(f(`Delete this take?`,`حذف هذه النسخة؟`),f(`Its ledger charge will also be removed.`,`ستُحذف تكلفتها من السجل أيضاً.`),f(`Delete`,`حذف`))&&(p(_.id,i),T())}}),C.addEventListener(`change`,e=>{if(!e.target.matches(`[data-symptom]`))return;let t=e.target.closest(`[data-v]`).dataset.v,n={symptom:e.target.value},r=_.versions.find(e=>e.id===t);e.target.value&&r.verdict===`pending`&&(n.verdict=`fix`),v(_.id,t,n),T()}),C.addEventListener(`input`,e=>{e.target.matches(`[data-notes]`)&&E(e.target.closest(`[data-v]`).dataset.v,e.target.value)}),o.querySelector(`#tk-log`).addEventListener(`click`,()=>S(_,T)),T()}function S(e,t){let n=e.settings,r=e.versions.length,i=Math.floor(r/2)+1;a({title:f(`Log a press`,`سجّل ضغطة`),body:`
      <p class="muted small">${f(`Records the current Suno settings as a snapshot and charges the credit ledger.`,`يحفظ إعدادات Suno الحالية كلقطة ويخصم من سجل الأرصدة.`)}</p>
      <div class="grid-2">
        <div class="field"><label for="lg-model">${f(`Model`,`النموذج`)}</label>
          <select class="select" id="lg-model">${Object.values(g).map(e=>`<option value="${e.id}" ${n.model===e.id?`selected`:``}>${l(e.name)}</option>`).join(``)}</select></div>
        <div class="field"><label for="lg-label">${f(`Label`,`التسمية`)}</label>
          <input class="input" id="lg-label" value="${i}" autocomplete="off" /></div>
      </div>
      <div class="field"><label for="lg-link">${f(`Suno link or ID (optional)`,`رابط Suno أو المعرّف (اختياري)`)}</label>
        <input class="input mono" id="lg-link" placeholder="https://suno.com/song/…" autocomplete="off" /></div>
      <div class="toggle-grid">
        <label class="switch"><input type="checkbox" id="lg-max" ${n.maxMode?`checked`:``} /><span class="track"></span>Max Mode</label>
        <label class="switch"><input type="checkbox" id="lg-pair" checked /><span class="track"></span>${f(`Log both versions (A + B)`,`سجّل النسختين (A + B)`)}</label>
        <label class="switch"><input type="checkbox" id="lg-charge" checked /><span class="track"></span>${f(`Charge credits`,`اخصم الأرصدة`)}</label>
      </div>
      <p class="faint small" id="lg-cost"></p>`,actions:[{label:f(`Cancel`,`إلغاء`)},{label:f(`Log press`,`سجّل`),kind:`btn-primary`,onClick:n=>{let r=e=>n.querySelector(e),a=r(`#lg-link`).value.trim().match(b)?.[0]||``,c=r(`#lg-label`).value.trim()||String(i),l={model:r(`#lg-model`).value,maxMode:r(`#lg-max`).checked,snapshot:{...e.settings,model:r(`#lg-model`).value,maxMode:r(`#lg-max`).checked}};r(`#lg-pair`).checked?(o(e.id,{...l,label:`${c}B`,charge:!1}),o(e.id,{...l,label:`${c}A`,sunoId:a,charge:r(`#lg-charge`).checked})):o(e.id,{...l,label:c,sunoId:a,charge:r(`#lg-charge`).checked}),s(f(`Press logged`,`تم تسجيل الضغطة`)),t()}}],onMount:e=>{let t=()=>{let t=e.querySelector(`#lg-max`).checked,n=e.querySelector(`#lg-charge`).checked;e.querySelector(`#lg-cost`).textContent=n?f(`${t?_.pressMax:_.press} credits will be logged for this press.`,`سيُسجَّل ${t?_.pressMax:_.press} رصيداً لهذه الضغطة.`):f(`No credits will be logged.`,`لن تُسجَّل أي أرصدة.`)};e.querySelectorAll(`input[type=checkbox]`).forEach(e=>e.addEventListener(`change`,t)),t()}})}export{x as render};