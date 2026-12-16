import{M as e,O as t,R as n,V as r,Z as i,at as a,ft as o,j as s,jt as c,k as l,p as u}from"./index-WiVp3dQv.js";import{i as d,n as f,t as p}from"./library-CCteQvDF.js";var m=30,h={coll:`all`,cat:``,q:``,sort:`order`,sonic:``};function g(g,_){_.sonic!=null&&o.some(e=>e.id===_.sonic)&&(h.sonic=_.sonic,_.sonic&&(h.cat=``,h.coll=`all`)),_.cat&&(h.cat=_.cat,h.coll=_.cat[0],_.sonic||(h.sonic=``));let v=e=>e.startsWith(`g-`)?`guitar`:e.startsWith(`s-`)?`strings`:e===`ar-khaleeji`?`globe`:``;g.innerHTML=`
  <section class="view library">
    <header class="page-head">
      <div><p class="eyebrow">${r(`Producer brief library`,`مكتبة موجزات المنتج`)}</p><h1>${r(`Prompt Library`,`مكتبة الأوامر`)}</h1>
        <p class="lede">${r(`800 ready Style Box briefs from your two volumes, grouped into 40 genre families with their recommended Exclude Styles. Filter by guitar, strings or Arabic/Khaleeji sound, copy one, or start a song from it.`,`٨٠٠ موجز جاهز لصندوق الأسلوب من مجلديك، موزعة على ٤٠ عائلة موسيقية مع الاستبعادات الموصى بها. صفِّ بالجيتار أو الوتريات أو الطابع العربي/الخليجي، وانسخ أحدها أو ابدأ منه أغنية.`)}</p></div>
    </header>
    <div class="toolbar">
      <label class="input-icon toolbar-search">${e(`search`)}<input class="input" id="lib-search" type="search" value="${s(h.q)}" placeholder="${r(`Search genre, guitar, strings, mood…`,`ابحث بالنوع أو الجيتار أو الوتريات أو المزاج…`)}" autocomplete="off" /></label>
      <div class="seg" id="lib-coll">
        ${[[`all`,`All`,`الكل`],[`A`,`Vol. 1`,`المجلد ١`],[`B`,`Vol. 2`,`المجلد ٢`],[`fav`,`Favorites`,`المفضلة`]].map(([e,t,n])=>`<button type="button" data-coll="${e}" id="lib-coll-${e}" class="${h.coll===e?`on`:``}">${r(t,n)}</button>`).join(``)}
      </div>
      <select class="select lib-sort" id="lib-sort" aria-label="${r(`Sort`,`ترتيب`)}">
        <option value="order" ${h.sort===`order`?`selected`:``}>${r(`Book order`,`ترتيب الكتاب`)}</option>
        <option value="short" ${h.sort===`short`?`selected`:``}>${r(`Shortest first`,`الأقصر أولاً`)}</option>
        <option value="long" ${h.sort===`long`?`selected`:``}>${r(`Longest first`,`الأطول أولاً`)}</option>
      </select>
    </div>
    <div class="sonic-strip" id="lib-sonic" role="group" aria-label="${r(`Filter by sonic texture`,`تصفية بالطابع الصوتي والآلات`)}">
      ${o.map(t=>{let n=v(t.id);return`<button type="button" class="chip ${h.sonic===t.id?`on`:``}" data-sonic="${t.id}" id="lib-sonic-${t.id||`all`}">${n?e(n):``}${s(r(t.en,t.ar))}</button>`}).join(``)}
    </div>
    <div class="library-layout">
      <nav class="cat-rail card" id="lib-cats" aria-label="${r(`Genre families`,`العائلات الموسيقية`)}"><div class="view-loading"><span class="spinner"></span></div></nav>
      <div class="lib-main">
        <div id="lib-cat-info"></div>
        <div class="row-between lib-count"><span class="faint small" id="lib-count"></span></div>
        <div id="lib-results" class="prompt-grid"></div>
        <div class="lib-more"><button class="btn btn-ghost" id="lib-more" type="button" hidden>${r(`Load more`,`تحميل المزيد`)}</button></div>
      </div>
    </div>
  </section>`;let y=e=>g.querySelector(e),b=null,x=m,S=[],C=()=>o.find(e=>e.id===h.sonic)||o[0],w=()=>{let e=new Set(i().favorites),t=h.q.toLowerCase().split(/\s+/).filter(Boolean),n=C(),r=b.prompts.filter(r=>h.coll===`fav`&&!e.has(r.id)||(h.coll===`A`||h.coll===`B`)&&r.collection!==h.coll||h.cat&&r.cat!==h.cat||!n.match(r)?!1:t.every(e=>r.search.includes(e)));return h.sort===`short`&&(r=[...r].sort((e,t)=>e.chars-t.chars)),h.sort===`long`&&(r=[...r].sort((e,t)=>t.chars-e.chars)),r},T=()=>{let e=b.categories.filter(e=>h.coll===`all`||h.coll===`fav`||e.collection===h.coll),t=new Set(i().favorites),a=C(),o={};for(let e of b.prompts)(h.coll!==`fav`||t.has(e.id))&&a.match(e)&&(o[e.cat]=(o[e.cat]||0)+1);y(`#lib-cats`).innerHTML=`
      <button type="button" class="cat-item ${h.cat?``:`on`}" data-cat="" id="lib-cat-all"><span>${r(`All families`,`كل العائلات`)}</span></button>
      ${e.map(e=>`<button type="button" class="cat-item ${h.cat===e.id?`on`:``}" data-cat="${e.id}" id="lib-cat-${e.id}" title="${s(e.name)}">
        <span class="cat-id mono" dir="ltr">${e.collection===`A`?`I`:`II`}·${n(e.index)}</span><span class="cat-name" dir="auto">${s(e.name)}</span><b class="cat-n">${n(o[e.id]||0)}</b></button>`).join(``)}`},E=()=>{let i=h.cat&&b.catMap[h.cat];if(!i){y(`#lib-cat-info`).innerHTML=``;return}let a=(i.notes||[]).filter(e=>!/^Recommended Exclude/i.test(e));y(`#lib-cat-info`).innerHTML=`
      <section class="cat-info card">
        <div><p class="eyebrow">${i.collection===`A`?r(`Volume 1`,`المجلد ١`):r(`Volume 2`,`المجلد ٢`)} · ${r(`Family`,`عائلة`)} ${n(i.index)}</p><h2>${s(i.name)}</h2>
          ${a.length?`<ul class="cat-notes">${a.map(e=>`<li>${s(e)}</li>`).join(``)}</ul>`:``}</div>
        ${i.exclude?`<div class="cat-exclude"><span class="eyebrow">${r(`Recommended Exclude Styles`,`الاستبعادات الموصى بها`)}</span><code dir="ltr">${s(i.exclude)}</code>
          <button class="btn btn-xs" id="lib-copy-ex" type="button">${e(`copy`)}${r(`Copy`,`نسخ`)}</button></div>`:``}
      </section>`,y(`#lib-copy-ex`)?.addEventListener(`click`,e=>t(i.exclude,`Exclude Styles`,e.currentTarget))},D=(t,i)=>{let a=b.catMap[t.cat],o=t.chars>=c.styleMin&&t.chars<=c.styleIdeal?`green`:t.chars>c.styleMax?`red`:``;return`<article class="prompt-card" data-id="${t.id}">
      <header class="row-between"><h3 dir="auto">${s(t.title)}</h3>
        <button class="icon-btn ${i.has(t.id)?`on`:``}" data-act="fav" type="button" id="lib-fav-${t.id}" aria-pressed="${i.has(t.id)}" title="${r(`Favorite`,`مفضلة`)}">${e(`star`)}</button></header>
      <p class="faint small prompt-cat">${s(a?.name||``)}</p>
      <p class="prompt-text mono" dir="ltr">${s(t.text)}</p>
      <footer class="row-between">
        <span class="faint small mono"><span class="${o}">${n(t.chars)}</span> ${r(`chars`,`حرف`)} · ${t.id}</span>
        <span class="row"><button class="btn btn-xs btn-ghost" data-act="copy" type="button" id="lib-copy-${t.id}">${e(`copy`)}${r(`Copy`,`نسخ`)}</button>
          <button class="btn btn-xs" data-act="start" type="button" id="lib-start-${t.id}">${e(`plus`)}${r(`Start song`,`ابدأ أغنية`)}</button></span>
      </footer>
    </article>`},O=(t=!0)=>{t&&(x=m,S=w());let a=new Set(i().favorites);y(`#lib-count`).textContent=r(`${S.length} prompt${S.length===1?``:`s`}`,`${n(S.length)} أمر`),y(`#lib-results`).innerHTML=S.length?S.slice(0,x).map(e=>D(e,a)).join(``):`<div class="empty card">${e(h.coll===`fav`?`star`:`search`)}<p>${h.coll===`fav`?r(`No favorites yet — star prompts to collect them here.`,`لا مفضلات بعد — ميّز الأوامر بنجمة لتجمعها هنا.`):r(`No prompts match. Try clearing a filter or using fewer words.`,`لا أوامر مطابقة. جرّب إلغاء أحد الفلاتر أو استخدام كلمات أقل.`)}</p></div>`,y(`#lib-more`).hidden=x>=S.length},k=()=>{T(),E(),O()},A=!0;return f().then(e=>{A&&(b=e,h.cat&&!b.catMap[h.cat]&&(h.cat=``),k())}).catch(t=>{A&&(y(`#lib-cats`).innerHTML=``,y(`#lib-results`).innerHTML=`<div class="empty card">${e(`alert`)}<p>${s(r(`Could not load prompt library`,`تعذر تحميل مكتبة الأوامر`))}: ${s(t.message)}</p></div>`)}),y(`#lib-search`).addEventListener(`input`,l(e=>{h.q=e.target.value.trim(),b&&O()},140)),y(`#lib-sort`).addEventListener(`change`,e=>{h.sort=e.target.value,b&&O()}),y(`#lib-sonic`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-sonic]`);t&&b&&(h.sonic=t.dataset.sonic,g.querySelectorAll(`#lib-sonic [data-sonic]`).forEach(e=>e.classList.toggle(`on`,e===t)),k())}),y(`#lib-coll`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-coll]`);t&&b&&(h.coll=t.dataset.coll,h.cat&&(h.coll===`A`||h.coll===`B`)&&h.cat[0]!==h.coll&&(h.cat=``),g.querySelectorAll(`#lib-coll button`).forEach(e=>e.classList.toggle(`on`,e===t)),k())}),y(`#lib-cats`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-cat]`);t&&b&&(h.cat=t.dataset.cat,g.querySelectorAll(`.cat-item`).forEach(e=>e.classList.toggle(`on`,e===t)),E(),O(),window.innerWidth<960&&y(`.lib-main`).scrollIntoView({behavior:`smooth`,block:`start`}))}),y(`#lib-more`).addEventListener(`click`,()=>{x+=m,O(!1)}),y(`#lib-results`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-act]`);if(!n||!b)return;let o=b.prompts.find(e=>e.id===n.closest(`[data-id]`).dataset.id);if(n.dataset.act===`copy`&&t(o.text,r(`Prompt`,`الأمر`),n),n.dataset.act===`fav`){a(o.id);let e=i().favorites.includes(o.id);n.classList.toggle(`on`,e),n.setAttribute(`aria-pressed`,e),h.coll===`fav`&&k()}if(n.dataset.act===`start`){let e=b.catMap[o.cat];u({title:o.title,style:o.text,exclude:e?.exclude||``,sourcePromptId:o.id,route:d(o),...p(o)})}}),()=>{A=!1}}export{g as render};