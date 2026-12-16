import{D as e,F as t,H as n,K as r,L as i,M as a,N as o,Ot as s,P as c,Pt as l,R as u,U as d,V as f,Z as p,et as m,j as h,k as g,z as _,zt as v}from"./index-WiVp3dQv.js";var y=[{id:`pending`,en:`Pending`,ar:`قيد التقييم`},{id:`keep`,en:`Keep`,ar:`اعتماد`},{id:`fix`,en:`Fix`,ar:`إصلاح`},{id:`discard`,en:`Discard`,ar:`استبعاد`}],b=/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;function x(s,d,x){s.innerHTML=`
  <div class="takes-layout">
    <section class="card takes-summary" aria-labelledby="tk-h">
      <div class="card-head"><div><h2 id="tk-h">${a(`takes`)}${f(`Takes`,`النسخ`)}</h2><p class="card-sub">${f(`Every press returns two versions. Log both, judge them by ear, and let the playbook tell you the first move.`,`كل ضغطة تُرجع نسختين. سجّلهما وقيّمهما بالأذن، ودع دليل الإصلاح يحدد أول خطوة.`)}</p></div>
        <button class="btn btn-primary" id="tk-log" type="button">${a(`plus`)}${f(`Log a press`,`سجّل ضغطة`)}</button></div>
      <dl class="tk-stats" id="tk-stats"></dl>
    </section>
    <div id="tk-list" class="take-list"></div>
  </div>`;let C=s.querySelector(`#tk-list`),w=()=>{let e=p().ledger.filter(e=>e.songId===d.id&&e.kind!==`download`).reduce((e,t)=>e+(t.credits||0),0),t=p().ledger.filter(e=>e.songId===d.id&&e.kind===`download`).length,n=d.versions.filter(e=>e.verdict===`keep`).length,r=d.versions.filter(e=>e.rating),i=r.length?r.reduce((e,t)=>e+t.rating,0)/r.length:0;s.querySelector(`#tk-stats`).innerHTML=`
      <div><dt>${f(`Takes`,`النسخ`)}</dt><dd>${u(d.versions.length)}</dd></div>
      <div><dt>${f(`Kept`,`المعتمدة`)}</dt><dd class="${n?`green`:``}">${u(n)}</dd></div>
      <div><dt>${f(`Avg rating`,`متوسط التقييم`)}</dt><dd>${i?u(i,{maximumFractionDigits:1}):`—`}</dd></div>
      <div><dt>${f(`Credits spent`,`الأرصدة المصروفة`)}</dt><dd>${u(e)}</dd></div>
      <div><dt>${f(`Downloads`,`التنزيلات`)}</dt><dd>${u(t)}</dd></div>`},T=()=>{w(),x.refreshBadges(),d.versions.length?C.innerHTML=d.versions.map(e=>{let n=v.find(t=>t.id===e.symptom),r=e.snapshot||{};return`<article class="card take verdict-${h(e.verdict)}" data-v="${h(e.id)}">
        <header class="take-head">
          <div class="take-id">
            <span class="take-letter">${h((e.label||`?`).slice(0,2))}</span>
            <div><strong>${h(e.label||f(`Take`,`نسخة`))}</strong>
              <p class="faint small">${_(e.createdAt)} · ${new Date(e.createdAt).toLocaleString(i(),{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`})}</p></div>
          </div>
          <div class="row take-badges">
            <span class="badge">${h(l[e.model]?.name||e.model)}</span>
            ${e.maxMode?`<span class="badge badge-amber">Max</span>`:``}
            ${r.styleInf==null?``:`<span class="badge mono">S ${h(r.styleInf)}</span>`}
            ${r.weirdness==null?``:`<span class="badge mono">W ${h(r.weirdness)}</span>`}
            ${r.audioInf==null?``:`<span class="badge mono">A ${h(r.audioInf)}</span>`}
            ${e.sunoId?`<a class="btn btn-xs btn-ghost" href="https://suno.com/song/${h(e.sunoId)}" target="_blank" rel="noopener" id="tk-open-${h(e.id)}">${a(`external`)}Suno</a>`:``}
          </div>
        </header>
        <div class="take-controls">
          <div class="stars" role="radiogroup" aria-label="${f(`Rating`,`التقييم`)}">${[1,2,3,4,5].map(t=>`<button type="button" data-rate="${t}" class="${e.rating>=t?`on`:``}" aria-label="${t}" id="tk-rate-${h(e.id)}-${t}">${a(`star`)}</button>`).join(``)}</div>
          <div class="seg seg-sm">${y.map(t=>`<button type="button" data-verdict="${t.id}" class="${e.verdict===t.id?`on`:``} vd-${t.id}" id="tk-vd-${h(e.id)}-${t.id}">${f(t.en,t.ar)}</button>`).join(``)}</div>
        </div>
        <div class="take-body">
          <div class="field"><label for="tk-sym-${h(e.id)}">${f(`What’s wrong? (diagnose)`,`ما المشكلة؟ (تشخيص)`)}</label>
            <select class="select" id="tk-sym-${h(e.id)}" data-symptom>
              <option value="">${f(`— Nothing / not diagnosed —`,`— لا شيء / بلا تشخيص —`)}</option>
              ${v.map(n=>`<option value="${n.id}" ${e.symptom===n.id?`selected`:``}>${h(t(n.title))}</option>`).join(``)}
            </select></div>
          <div class="field"><label for="tk-notes-${h(e.id)}">${f(`Listening notes`,`ملاحظات الاستماع`)}</label>
            <textarea class="textarea" rows="2" id="tk-notes-${h(e.id)}" data-notes dir="auto" placeholder="${f(`0:45 vocal drifts… chorus lands hard…`,`0:45 الصوت ينجرف… اللازمة قوية…`)}">${h(e.notes||``)}</textarea></div>
        </div>
        ${n?`<div class="rx">
          <div class="rx-head">${a(n.icon)}<b>${f(`First algorithmic move`,`أول خطوة خوارزمية`)}</b></div>
          <ol>${t(n.steps).map(e=>`<li>${h(e)}</li>`).join(``)}</ol>
          ${n.settings.length?`<div class="chips">${n.settings.map(e=>`<span class="chip chip-static mono">${h(e)}</span>`).join(``)}</div>`:``}
        </div>`:``}
        <footer class="take-foot">
          <button class="btn btn-xs btn-ghost" data-act="dl" type="button" id="tk-dl-${h(e.id)}">${a(`download`)}${f(`Log download`,`سجّل تنزيلاً`)}</button>
          <button class="btn btn-xs btn-ghost" data-act="id" type="button" id="tk-link-${h(e.id)}">${a(`edit`)}${e.sunoId?f(`Edit link`,`عدّل الرابط`):f(`Add Suno link`,`أضف رابط Suno`)}</button>
          <span class="spacer"></span>
          <button class="icon-btn" data-act="del" type="button" id="tk-del-${h(e.id)}" title="${f(`Delete take`,`حذف النسخة`)}">${a(`trash`)}</button>
        </footer>
      </article>`}).join(``):C.innerHTML=`<div class="card empty">${a(`wave`)}<h3>${f(`No takes logged yet`,`لا توجد نسخ مسجلة بعد`)}</h3><p class="muted">${f(`After you press Create in Suno, log the press here. Paste the song link to jump back to it later.`,`بعد الضغط على Create في Suno سجّل الضغطة هنا. الصق رابط الأغنية للعودة إليها لاحقاً.`)}</p></div>`},E=g((e,t)=>m(d.id,e,{notes:t}),300);C.addEventListener(`click`,async t=>{let i=t.target.closest(`[data-v]`);if(!i)return;let a=i.dataset.v,s=t.target.closest(`[data-rate]`);if(s){let e=d.versions.find(e=>e.id===a),t=Number(s.dataset.rate);m(d.id,a,{rating:e.rating===t?0:t}),T();return}let l=t.target.closest(`[data-verdict]`);if(l){m(d.id,a,{verdict:l.dataset.verdict}),l.dataset.verdict===`keep`&&c(f(`Marked as keeper — next: surgery or Studio 2.0 export`,`تم الاعتماد — التالي: الجراحة أو التصدير عبر Studio 2.0`)),T();return}let u=t.target.closest(`[data-act]`);if(u){if(u.dataset.act===`dl`&&(n({kind:`download`,songId:d.id,versionId:a,credits:0,note:d.title}),c(f(`Download logged against your monthly cap`,`تم تسجيل التنزيل ضمن الحد الشهري`)),w()),u.dataset.act===`id`){let e=d.versions.find(e=>e.id===a);o({title:f(`Suno song link`,`رابط أغنية Suno`),body:`<div class="field"><label for="tk-id-input">${f(`Paste the song URL or ID`,`الصق رابط الأغنية أو المعرّف`)}</label><input class="input mono" id="tk-id-input" value="${h(e.sunoId)}" placeholder="https://suno.com/song/…" autocomplete="off" /></div>`,actions:[{label:f(`Cancel`,`إلغاء`)},{label:f(`Save`,`حفظ`),kind:`btn-primary`,onClick:e=>{let t=e.querySelector(`#tk-id-input`).value.trim(),n=t.match(b)?.[0]||``;if(t&&!n)return c(f(`That does not look like a Suno song link`,`هذا لا يبدو رابط أغنية Suno`),`err`),!0;m(d.id,a,{sunoId:n}),T()}}],onMount:e=>e.querySelector(`#tk-id-input`).focus()})}u.dataset.act===`del`&&await e(f(`Delete this take?`,`حذف هذه النسخة؟`),f(`Its ledger charge will also be removed.`,`ستُحذف تكلفتها من السجل أيضاً.`),f(`Delete`,`حذف`))&&(r(d.id,a),T())}}),C.addEventListener(`change`,e=>{if(!e.target.matches(`[data-symptom]`))return;let t=e.target.closest(`[data-v]`).dataset.v,n={symptom:e.target.value},r=d.versions.find(e=>e.id===t);e.target.value&&r.verdict===`pending`&&(n.verdict=`fix`),m(d.id,t,n),T()}),C.addEventListener(`input`,e=>{e.target.matches(`[data-notes]`)&&E(e.target.closest(`[data-v]`).dataset.v,e.target.value)}),s.querySelector(`#tk-log`).addEventListener(`click`,()=>S(d,T)),T()}function S(e,t){let n=e.settings,r=e.versions.length,i=Math.floor(r/2)+1;o({title:f(`Log a press`,`سجّل ضغطة`),body:`
      <p class="muted small">${f(`Records the current Suno settings as a snapshot and charges the credit ledger.`,`يحفظ إعدادات Suno الحالية كلقطة ويخصم من سجل الأرصدة.`)}</p>
      <div class="grid-2">
        <div class="field"><label for="lg-model">${f(`Model`,`النموذج`)}</label>
          <select class="select" id="lg-model">${Object.values(l).map(e=>`<option value="${e.id}" ${n.model===e.id?`selected`:``}>${h(e.name)}</option>`).join(``)}</select></div>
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
      <p class="faint small" id="lg-cost"></p>`,actions:[{label:f(`Cancel`,`إلغاء`)},{label:f(`Log press`,`سجّل`),kind:`btn-primary`,onClick:n=>{let r=e=>n.querySelector(e),a=r(`#lg-link`).value.trim().match(b)?.[0]||``,o=r(`#lg-label`).value.trim()||String(i),s={model:r(`#lg-model`).value,maxMode:r(`#lg-max`).checked,snapshot:{...e.settings,model:r(`#lg-model`).value,maxMode:r(`#lg-max`).checked}};r(`#lg-pair`).checked?(d(e.id,{...s,label:`${o}B`,charge:!1}),d(e.id,{...s,label:`${o}A`,sunoId:a,charge:r(`#lg-charge`).checked})):d(e.id,{...s,label:o,sunoId:a,charge:r(`#lg-charge`).checked}),c(f(`Press logged`,`تم تسجيل الضغطة`)),t()}}],onMount:e=>{let t=()=>{let t=e.querySelector(`#lg-max`).checked,n=e.querySelector(`#lg-charge`).checked;e.querySelector(`#lg-cost`).textContent=n?f(`${t?s.pressMax:s.press} credits will be logged for this press.`,`سيُسجَّل ${t?s.pressMax:s.press} رصيداً لهذه الضغطة.`):f(`No credits will be logged.`,`لن تُسجَّل أي أرصدة.`)};e.querySelectorAll(`input[type=checkbox]`).forEach(e=>e.addEventListener(`change`,t)),t()}})}export{x as render};