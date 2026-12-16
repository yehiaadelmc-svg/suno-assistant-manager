import{D as e,G as t,M as n,P as r,R as i,V as a,Z as o,f as s,g as c,h as l,i as u,it as d,j as f,l as p,n as m,p as h,q as g,u as _,z as v}from"./index-WiVp3dQv.js";function y(y){let b=``,x=`all`;y.innerHTML=`
  <section class="view">
    <header class="page-head">
      <div><p class="eyebrow">${a(`Projects`,`المشاريع`)}</p><h1>${a(`Songs`,`الأغاني`)}</h1>
        <p class="lede">${a(`Every song keeps its Style Box, lyrics, settings, takes and pipeline progress together.`,`كل أغنية تحفظ صندوق الأسلوب والكلمات والإعدادات والنسخ وتقدم الخطوات معاً.`)}</p></div>
      <div class="page-actions"><button class="btn btn-primary" id="songs-new" type="button">${n(`plus`)}${a(`New song`,`أغنية جديدة`)}</button></div>
    </header>
    <div class="toolbar">
      <label class="input-icon toolbar-search">${n(`search`)}<input class="input" id="songs-search" type="search" placeholder="${a(`Search songs…`,`ابحث في الأغاني…`)}" autocomplete="off" /></label>
      <div class="seg" id="songs-filter" role="tablist">
        ${[[`all`,`All`,`الكل`],[`progress`,`In progress`,`قيد العمل`],[`keep`,`Has a keeper`,`بها نسخة معتمدة`],[`firewall`,`Arabic · Western`,`عربي · غربي`]].map(([e,t,n])=>`<button type="button" data-f="${e}" class="${e===`all`?`on`:``}" id="songs-filter-${e}">${a(t,n)}</button>`).join(``)}
      </div>
    </div>
    <div id="songs-list" class="song-grid"></div>
  </section>`;let S=y.querySelector(`#songs-list`);function C(){let e=p().filter(e=>b&&!`${e.title} ${e.style} ${e.lyrics}`.toLowerCase().includes(b)?!1:x===`progress`?!e.versions.some(e=>e.verdict===`keep`):x===`keep`?e.versions.some(e=>e.verdict===`keep`):x!==`firewall`||e.route===`firewall`);e.length?S.innerHTML=e.map(e=>{let t=c(e),r=d(e),o=e.versions.filter(e=>e.verdict===`keep`).length,p=[e.voiceAttached&&a(`Voice`,`بصمة`),e.duet&&a(`Duet`,`ثنائي`),e.karaoke&&`-1`,e.instrumental&&!e.karaoke&&a(`Instrumental`,`موسيقى`)].filter(Boolean);return`<article class="song-card card" data-id="${f(e.id)}">
        <a class="song-card-link" href="#/song/${f(e.id)}" id="song-open-${f(e.id)}" aria-label="${f(e.title)}"></a>
        <header class="row-between">
          <div class="song-card-title"><h3 dir="auto">${f(e.title||a(`Untitled`,`بلا عنوان`))}</h3>
            <p class="faint small">${f(_(m,e.language))} · ${f(_(u,e.route))}</p></div>
          <div class="song-card-menu">
            <button class="icon-btn" data-act="dup" title="${a(`Duplicate`,`نسخ المشروع`)}" id="song-dup-${f(e.id)}" type="button">${n(`copy`)}</button>
            <button class="icon-btn" data-act="del" title="${a(`Delete`,`حذف`)}" id="song-del-${f(e.id)}" type="button">${n(`trash`)}</button>
          </div>
        </header>
        <p class="song-card-style mono" ${e.style?`dir="ltr"`:``}>${f(e.style?e.style.slice(0,150)+(e.style.length>150?`…`:``):a(`No Style Box yet.`,`لا يوجد صندوق أسلوب بعد.`))}</p>
        <div class="song-card-scores">
          ${l(t.style,!0,a(`style`,`أسلوب`))}
          ${e.instrumental?``:l(t.lyrics,!0,a(`lyrics`,`كلمات`))}
          <div class="song-card-meta">
            <span>${n(`takes`)}${i(e.versions.length)} ${a(`takes`,`نسخ`)}${o?` · <b class="green">${i(o)} ${a(`kept`,`معتمدة`)}</b>`:``}</span>
            <span class="faint">${v(e.updatedAt)}</span>
          </div>
        </div>
        <footer>
          <div class="row-between small"><span class="next-step">${n(`arrow`,`flip-rtl`)}${f(s(e))}</span><span class="faint">${i(r.done)}/10</span></div>
          <div class="progress"><i style="width:${r.pct}%"></i></div>
          ${p.length?`<div class="chips">${p.map(e=>`<span class="badge">${f(e)}</span>`).join(``)}</div>`:``}
        </footer>
      </article>`}).join(``):S.innerHTML=`<div class="empty card">${n(`songs`)}<p>${o().songs.length?a(`No songs match this filter.`,`لا توجد أغانٍ مطابقة.`):a(`Your desk is empty. Create your first song.`,`مكتبك فارغ. أنشئ أول أغنية.`)}</p></div>`}C(),y.querySelector(`#songs-new`).addEventListener(`click`,()=>h()),y.querySelector(`#songs-search`).addEventListener(`input`,e=>{b=e.target.value.trim().toLowerCase(),C()}),y.querySelector(`#songs-filter`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-f]`);t&&(x=t.dataset.f,y.querySelectorAll(`#songs-filter button`).forEach(e=>e.classList.toggle(`on`,e===t)),C())}),S.addEventListener(`click`,async n=>{let i=n.target.closest(`button[data-act]`);if(!i)return;n.preventDefault();let o=i.closest(`[data-id]`).dataset.id;i.dataset.act===`dup`&&(g(o),r(a(`Song duplicated`,`تم نسخ الأغنية`)),C()),i.dataset.act===`del`&&await e(a(`Delete this song?`,`حذف هذه الأغنية؟`),a(`Its Style Box, lyrics and takes will be removed from this browser.`,`سيُحذف صندوق الأسلوب والكلمات والنسخ من هذا المتصفح.`),a(`Delete`,`حذف`))&&(t(o),r(a(`Song deleted`,`تم حذف الأغنية`)),C())})}export{y as render};