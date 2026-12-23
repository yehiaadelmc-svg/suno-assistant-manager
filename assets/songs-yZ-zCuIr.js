import{A as e,F as t,H as n,J as r,L as i,P as a,V as o,W as s,X as c,_ as l,et as u,g as d,i as f,kt as p,l as m,m as h,n as g,p as _,st as v,u as y,ut as b}from"./index-CzBRNmJx.js";function x(x){let S=``,C=`all`;x.innerHTML=`
  <section class="view">
    <header class="page-head">
      <div><p class="eyebrow">${s(`Projects`,`المشاريع`)} · <span dir="ltr">v2.0 Calibrated</span></p><h1>${s(`Songs`,`الأغاني`)}</h1>
        <p class="lede">${s(`Every song keeps its calibrated Style Box, blueprint rig, lyrics, S1–S10 settings, takes and pipeline progress together.`,`كل أغنية تحفظ صندوق الأسلوب المعاير والمخطط والكلمات وإعدادات S1–S10 والنسخ وتقدم الخطوات معاً.`)}</p></div>
      <div class="page-actions"><button class="btn btn-primary" id="songs-new" type="button">${t(`plus`)}${s(`New song`,`أغنية جديدة`)}</button></div>
    </header>
    <div class="toolbar">
      <label class="input-icon toolbar-search">${t(`search`)}<input class="input" id="songs-search" type="search" placeholder="${s(`Search songs…`,`ابحث في الأغاني…`)}" autocomplete="off" /></label>
      <div class="seg" id="songs-filter" role="tablist">
        ${[[`all`,`All`,`الكل`],[`progress`,`In progress`,`قيد العمل`],[`keep`,`Has a keeper`,`بها نسخة معتمدة`],[`firewall`,`Arabic · Western`,`عربي · غربي`]].map(([e,t,n])=>`<button type="button" data-f="${e}" class="${e===`all`?`on`:``}" id="songs-filter-${e}">${s(t,n)}</button>`).join(``)}
      </div>
    </div>
    <div id="songs-list" class="song-grid"></div>
  </section>`;let w=x.querySelector(`#songs-list`);function T(){let e=m().filter(e=>S&&!`${e.title} ${e.style} ${e.lyrics}`.toLowerCase().includes(S)?!1:C===`progress`?!e.versions.some(e=>e.verdict===`keep`):C===`keep`?e.versions.some(e=>e.verdict===`keep`):C!==`firewall`||e.route===`firewall`);e.length?w.innerHTML=e.map(e=>{let r=l(e),i=v(e),c=e.versions.filter(e=>e.verdict===`keep`).length,u=p.find(t=>t.id===e.settings?.scenario),m=b[e.blueprint?.mixProfile||`A_WARM_ORGANIC`]?.short||`Profile A`,h=[u?`${u.code} · ${e.settings?.model||`v6`}`:e.settings?.model||`v6`,m,e.voiceAttached&&s(`Voice`,`بصمة`),e.duet&&s(`Duet`,`ثنائي`),e.karaoke&&`-1`,e.instrumental&&!e.karaoke&&s(`Instrumental`,`موسيقى`)].filter(Boolean);return`<article class="song-card card" data-id="${a(e.id)}">
        <a class="song-card-link" href="#/song/${a(e.id)}/style" id="song-open-${a(e.id)}" aria-label="${a(e.title)}"></a>
        <header class="row-between">
          <div class="song-card-title"><h3 dir="auto">${a(e.title||s(`Untitled`,`بلا عنوان`))}</h3>
            <p class="faint small">${a(y(g,e.language))} · ${a(y(f,e.route))}</p></div>
          <div class="song-card-menu">
            <button class="icon-btn" data-act="dup" title="${s(`Duplicate`,`نسخ المشروع`)}" id="song-dup-${a(e.id)}" type="button">${t(`copy`)}</button>
            <button class="icon-btn" data-act="del" title="${s(`Delete`,`حذف`)}" id="song-del-${a(e.id)}" type="button">${t(`trash`)}</button>
          </div>
        </header>
        <p class="song-card-style mono" ${e.style?`dir="ltr"`:``}>${a(e.style?e.style.slice(0,150)+(e.style.length>150?`…`:``):s(`No Style Box yet.`,`لا يوجد صندوق أسلوب بعد.`))}</p>
        <div class="song-card-scores">
          ${d(r.style,!0,s(`style`,`أسلوب`))}
          ${e.instrumental?``:d(r.lyrics,!0,s(`lyrics`,`كلمات`))}
          <div class="song-card-meta">
            <span>${t(`takes`)}${o(e.versions.length)} ${s(`takes`,`نسخ`)}${c?` · <b class="green">${o(c)} ${s(`kept`,`معتمدة`)}</b>`:``}</span>
            <span class="faint">${n(e.updatedAt)}</span>
          </div>
        </div>
        <footer>
          <div class="row-between small"><span class="next-step">${t(`arrow`,`flip-rtl`)}${a(_(e))}</span><span class="faint">${o(i.done)}/10</span></div>
          <div class="progress"><i style="width:${i.pct}%"></i></div>
          ${h.length?`<div class="chips">${h.map((e,t)=>`<span class="badge ${t===1?`badge-amber`:``}" dir="ltr">${a(e)}</span>`).join(``)}</div>`:``}
        </footer>
      </article>`}).join(``):w.innerHTML=`<div class="empty card">${t(`songs`)}<p>${u().songs.length?s(`No songs match this filter.`,`لا توجد أغانٍ مطابقة.`):s(`Your desk is empty. Create your first song.`,`مكتبك فارغ. أنشئ أول أغنية.`)}</p></div>`}T(),x.querySelector(`#songs-new`).addEventListener(`click`,()=>h()),x.querySelector(`#songs-search`).addEventListener(`input`,e=>{S=e.target.value.trim().toLowerCase(),T()}),x.querySelector(`#songs-filter`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-f]`);t&&(C=t.dataset.f,x.querySelectorAll(`#songs-filter button`).forEach(e=>e.classList.toggle(`on`,e===t)),T())}),w.addEventListener(`click`,async t=>{let n=t.target.closest(`button[data-act]`);if(!n)return;t.preventDefault();let a=n.closest(`[data-id]`).dataset.id;n.dataset.act===`dup`&&(c(a),i(s(`Song duplicated`,`تم نسخ الأغنية`)),T()),n.dataset.act===`del`&&await e(s(`Delete this song?`,`حذف هذه الأغنية؟`),s(`Its Style Box, lyrics and takes will be removed from this browser.`,`سيُحذف صندوق الأسلوب والكلمات والنسخ من هذا المتصفح.`),s(`Delete`,`حذف`))&&(r(a),i(s(`Song deleted`,`تم حذف الأغنية`)),T())})}export{x as render};