import{$ as e,Bt as t,M as n,N as r,O as i,P as a,R as o,V as s,b as c,c as l,d as u,h as d,j as f,jt as p,k as m,m as h,n as g,r as _,u as v,v as y,x as b,xt as x,y as S}from"./index-WiVp3dQv.js";import{i as C,t as w}from"./ai-DzdraiAs.js";function T(r,l,g){let v=x(l.palette),C=e=>{let t=e.replace(/[[\]]/g,``).split(`|`).map(e=>e.trim());return t.length>=2?`${t[0]} · ${t[1].split(`,`)[0]}`:t[0]};r.innerHTML=`
  <div class="style-layout lyrics-layout">
    <div class="stack">
      <section class="card" aria-labelledby="ly-h">
        <div class="card-head">
          <div><h2 id="ly-h">${n(`lyrics`)}${s(`Lyrics Box`,`صندوق الكلمات`)}</h2><p class="card-sub">${s(`Up to ${o(p.lyricsMax)} characters · one compound English tag per section`,`حتى ${o(p.lyricsMax)} حرف · وسم إنجليزي مركب لكل قسم`)}</p></div>
          <div class="row">
            <div class="seg" id="ly-mode">${_.map(e=>`<button type="button" data-mode="${e.id}" class="${l.mode===e.id?`on`:``}" id="ly-mode-${e.id}">${s(e.en,e.ar)}</button>`).join(``)}</div>
          </div>
        </div>
        <div class="lyrics-toolbar">
          <div class="tag-strip" id="ly-tags" aria-label="${s(`Insert a section tag`,`أدرج وسم قسم`)}">
            ${v.map((e,t)=>`<button class="chip mono on" type="button" id="ly-ptag-${t}" data-rawtag="${f(e)}" title="${f(e)}">${n(`bolt`)}${f(C(e))}</button>`).join(``)}
            ${t.map((e,t)=>`<button class="chip mono" type="button" id="ly-tag-${t}" data-tag="${t}" title="${f(e)}">${f(e.split(`|`)[0].replace(/[[\]]/g,``).trim())}</button>`).join(``)}
          </div>
          <div class="row">
            <button class="btn btn-xs" data-lfix="commas" id="ly-fix-commas" type="button">${n(`wand`)}${s(`Strip line-end commas`,`احذف فواصل نهاية السطر`)}</button>
            <button class="btn btn-xs" data-lfix="end" id="ly-fix-end" type="button">${n(`wand`)}${s(`Add [End]`,`أضف [End]`)}</button>
            <button class="btn btn-xs" data-lfix="tashkeel" id="ly-fix-tashkeel" type="button">${n(`wand`)}${s(`Keep only sukun + shadda`,`أبقِ السكون والشدة فقط`)}</button>
            <span class="spacer"></span>
            <button class="btn btn-sm btn-ghost" id="ly-ai" type="button">${n(`sparkle`)}${s(`AI lyricist`,`الشاعر الذكي`)}</button>
            <button class="btn btn-sm" id="ly-copy" type="button">${n(`copy`)}${s(`Copy`,`نسخ`)}</button>
          </div>
        </div>
        <textarea class="textarea lyrics" id="ly-text" dir="auto" spellcheck="false" placeholder="[Verse 1 | Sparse Felt Piano | Intimate Male Vocal]&#10;…">${f(l.lyrics)}</textarea>
        <div class="lyrics-stats" id="ly-stats"></div>
      </section>
    </div>
    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="la-h">
        <div class="analysis-top"><div id="ly-score"></div><div><h2 id="la-h">${s(`Lyric analysis`,`تحليل الكلمات`)}</h2><p class="card-sub">${s(`Tags, prosody budget & diction`,`الوسوم وميزانية الوزن والنطق`)}</p></div></div>
        <div class="structure">
          <div class="row-between"><span class="eyebrow">${s(`Structure map`,`خريطة الهيكل`)}</span><span class="faint small mono">75%</span></div>
          <div class="structure-bar" id="ly-structure"></div>
        </div>
        <div id="ly-findings"></div>
      </section>
    </aside>
  </div>`;let w=r.querySelector(`#ly-text`),T=()=>{let e=y(w.value,u(l));r.querySelector(`#ly-score`).innerHTML=d(w.value.trim()?e.score:null,!1,s(`score`,`النتيجة`));let t=e.metrics,[n,i]=l.mode===`hiphop`?[p.hiphopMin,p.hiphopMax]:[p.wordsMin,p.wordsMax],a=t.words>=n&&t.words<=i?`green`:`yellow`;r.querySelector(`#ly-stats`).innerHTML=`
      <span><b class="${a}">${o(t.words)}</b> ${s(`words`,`كلمة`)} <small class="faint">(${o(n)}–${o(i)})</small></span>
      <span><b class="${t.chars>p.lyricsMax?`red`:``}">${o(t.chars)}</b>/${o(p.lyricsMax)} ${s(`chars`,`حرف`)}</span>
      <span><b>${o(t.lines)}</b> ${s(`sung lines`,`سطر مغنى`)}</span>
      <span><b>${o(t.sections)}</b> ${s(`sections`,`أقسام`)}</span>`;let c=r.querySelector(`#ly-structure`);c.innerHTML=e.timeline.length?e.timeline.map(e=>`<span class="seg-part ${e.isBreak?`is-break`:``} kind-${(e.name.match(/chorus|verse|bridge|intro|outro|pre/i)?.[0]||`x`).toLowerCase()}" style="flex:${Math.max(.6,e.widthPct*100)}" title="${f(e.tag||e.name)} · ${e.lines} ${s(`lines`,`أسطر`)}"><i>${f(e.name)}</i></span>`).join(``)+`<span class="mark-75" aria-hidden="true"></span>`:`<span class="faint small">${s(`Sections appear here as you tag them.`,`تظهر الأقسام هنا عند وسمها.`)}</span>`,r.querySelector(`#ly-findings`).innerHTML=h(e.findings),g.refreshBadges()},D=m(()=>e(l.id,{lyrics:w.value}),150);w.addEventListener(`input`,()=>{T(),D()});let O=t=>{w.value=t,e(l.id,{lyrics:t}),T()};r.querySelector(`#ly-mode`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-mode]`);n&&(e(l.id,{mode:n.dataset.mode}),r.querySelectorAll(`#ly-mode button`).forEach(e=>e.classList.toggle(`on`,e===n)),T())}),r.querySelector(`#ly-tags`).addEventListener(`click`,n=>{let r=n.target.closest(`[data-tag], [data-rawtag]`);if(!r)return;let i=r.dataset.rawtag||t[Number(r.dataset.tag)],a=w.selectionStart??w.value.length,o=w.value.slice(0,a),s=w.value.slice(a),c=`${o&&!o.endsWith(`

`)?o.endsWith(`
`)?`
`:`

`:``}${i}\n`;w.value=o+c+s;let u=(o+c).length;w.focus(),w.setSelectionRange(u,u),e(l.id,{lyrics:w.value}),T()}),r.addEventListener(`click`,e=>{let t=e.target.closest(`[data-lfix]`);if(!t)return;let n=w.value;t.dataset.lfix===`commas`&&O(b(w.value)),t.dataset.lfix===`end`&&O(S(w.value)),t.dataset.lfix===`tashkeel`&&O(c(w.value)),a(s(`Fix applied`,`تم تطبيق الإصلاح`),`ok`,{label:s(`Undo`,`تراجع`),onClick:()=>O(n)})}),r.querySelector(`#ly-copy`).addEventListener(`click`,e=>i(w.value,s(`Lyrics`,`الكلمات`),e.currentTarget)),r.querySelector(`#ly-ai`).addEventListener(`click`,()=>E(l,w.value,e=>{let t=w.value;O(e),a(s(`Lyrics updated`,`تم تحديث الكلمات`),`ok`,{label:s(`Undo`,`تراجع`),onClick:()=>O(t)})})),T()}function E(e,t,i){if(!l(w))return;let a=``,c=null;r({title:s(`AI lyricist`,`الشاعر الذكي`),wide:!0,body:`
      <div class="seg" id="ai-ly-mode"><button type="button" class="on" data-m="write" id="ai-ly-write">${s(`Write new`,`كتابة جديدة`)}</button><button type="button" data-m="polish" id="ai-ly-polish" ${t.trim()?``:`disabled`}>${s(`Polish current lyrics`,`تنقيح الكلمات الحالية`)}</button></div>
      <div id="ai-ly-write-fields" class="stack">
        <div class="field"><label for="ai-ly-brief">${s(`Story / human scene`,`القصة / المشهد الإنساني`)}</label>
          <textarea class="textarea" id="ai-ly-brief" rows="3" dir="auto" placeholder="${s(`A concrete moment, not a cliché — e.g. he still saves the first good news of the day to tell her, then remembers they broke up.`,`لحظة ملموسة لا كليشيه — مثلاً: لسه بيحوش أول خبر حلو في اليوم عشان يحكيهولها، وبعدين يفتكر إنهم سابوا بعض.`)}">${f(e.notes||``)}</textarea></div>
        <div class="grid-2">
          <div class="field"><label for="ai-ly-dialect">${s(`Dialect`,`اللهجة`)}</label><input class="input" id="ai-ly-dialect" value="${f(v(g,e.language))}" dir="auto" /></div>
          <div class="field"><label for="ai-ly-structure">${s(`Structure`,`الهيكل`)}</label><input class="input" id="ai-ly-structure" value="Intro, Verse 1, Pre-Chorus, Chorus, Verse 2, Chorus, Instrumental Break, Bridge, Final Chorus, Outro" dir="ltr" /></div>
        </div>
      </div>
      <div id="ai-ly-out"></div>`,actions:[{label:s(`Close`,`إغلاق`)},{label:s(`Generate`,`توليد`),kind:`btn-ghost`,onClick:async r=>{let i=r.querySelector(`#ai-ly-mode .on`).dataset.m,l=r.querySelector(`#ai-ly-out`);c?.abort(),c=new AbortController,l.innerHTML=`<div class="row ai-wait"><span class="spinner"></span><span class="muted">${s(`Writing…`,`جارٍ الكتابة…`)}</span></div>`;try{a=await C(i===`polish`?{existing:t,signal:c.signal}:{brief:r.querySelector(`#ai-ly-brief`).value,dialect:r.querySelector(`#ai-ly-dialect`).value,structure:r.querySelector(`#ai-ly-structure`).value,signal:c.signal}),a=a.trim().replace(/^```\w*\s*|```$/g,``);let n=y(a,u(e));l.innerHTML=`<div class="copy-block"><div class="copy-head"><span class="eyebrow">${o(n.metrics.words)} ${s(`words`,`كلمة`)} · ${s(`score`,`النتيجة`)} ${o(n.score)}</span></div><pre class="rtl-text" dir="auto">${f(a)}</pre></div>`,r.querySelector(`#modal-action-2`)?.removeAttribute(`disabled`)}catch(e){if(e.name===`AbortError`)return!0;l.innerHTML=`<div class="finding lv-error"><span class="lv">${n(`x`)}</span><span>${f(e.message)}</span><span></span></div>`}return!0}},{label:s(`Replace lyrics`,`استبدل الكلمات`),kind:`btn-primary`,onClick:()=>{if(a)i(a);else return!0}}],onMount:e=>{e.querySelector(`#modal-action-2`)?.setAttribute(`disabled`,``),e.querySelector(`#ai-ly-mode`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-m]`);n&&!n.disabled&&(e.querySelectorAll(`#ai-ly-mode button`).forEach(e=>e.classList.toggle(`on`,e===n)),e.querySelector(`#ai-ly-write-fields`).style.display=n.dataset.m===`write`?``:`none`)})}}).addEventListener(`close`,()=>c?.abort(),{once:!0})}export{T as render};