import{At as e,C as t,F as n,I as r,L as i,M as a,P as o,R as s,S as c,V as l,W as u,b as d,c as f,f as p,fn as m,g as h,h as g,j as _,n as v,nn as y,nt as b,r as x,u as S,x as C,xn as w,y as T,zt as E}from"./index-CzBRNmJx.js";import{i as D,t as O}from"./ai-B_LQsMl7.js";function k(r,f,v){let S=y(f.palette),D=f.blueprint?.structure||`v_pc_c_b`,O=e=>{let t=e.replace(/[[\]]/g,``).split(`|`).map(e=>e.trim());return t.length>=2?`${t[0]} · ${t[1].split(`,`)[0]}`:t[0]};r.innerHTML=`
  <div class="style-layout lyrics-layout">
    <div class="stack">
      <section class="card" aria-labelledby="ly-h">
        <div class="card-head">
          <div><h2 id="ly-h">${n(`lyrics`)}${u(`Lyrics Box`,`صندوق الكلمات`)}</h2><p class="card-sub">${u(`Up to ${l(m.lyricsMax)} characters · one compound English tag per section · zero root-vowel stretching`,`حتى ${l(m.lyricsMax)} حرف · وسم إنجليزي مركب لكل قسم · بلا مطّ لحروف المد`)}</p></div>
          <div class="row">
            <div class="seg" id="ly-mode">${x.map(e=>`<button type="button" data-mode="${e.id}" class="${f.mode===e.id?`on`:``}" id="ly-mode-${e.id}">${u(e.en,e.ar)}</button>`).join(``)}</div>
          </div>
        </div>
        <div class="lyrics-toolbar">
          <div class="ly-struct-row">
            <select class="select" id="ly-struct-select" aria-label="${u(`Calibrated song structure`,`هيكل الأغنية المعاير`)}">
              ${e.map(e=>`<option value="${e.id}" ${D===e.id?`selected`:``}>${o(s(e.label))}</option>`).join(``)}
            </select>
            <button class="btn btn-sm btn-ghost" id="ly-struct-insert" type="button">${n(`layers`)}${u(`Insert structure tags`,`إدراج هيكل الوسوم`)}</button>
          </div>
          <div class="tag-strip" id="ly-tags" aria-label="${u(`Insert a section tag`,`أدرج وسم قسم`)}">
            ${S.map((e,t)=>`<button class="chip mono on" type="button" id="ly-ptag-${t}" data-rawtag="${o(e)}" title="${o(e)}">${n(`bolt`)}${o(O(e))}</button>`).join(``)}
            ${w.map((e,t)=>`<button class="chip mono" type="button" id="ly-tag-${t}" data-tag="${t}" title="${o(e)}">${o(e.split(`|`)[0].replace(/[[\]]/g,``).trim())}</button>`).join(``)}
          </div>
          <div class="row">
            <button class="btn btn-xs" data-lfix="commas" id="ly-fix-commas" type="button">${n(`wand`)}${u(`Strip line-end commas`,`احذف فواصل نهاية السطر`)}</button>
            <button class="btn btn-xs" data-lfix="stretch" id="ly-fix-stretch" type="button">${n(`wand`)}${u(`Fix stretched vowels`,`إصلاح مطّ الحروف`)}</button>
            <button class="btn btn-xs" data-lfix="end" id="ly-fix-end" type="button">${n(`wand`)}${u(`Add [End]`,`أضف [End]`)}</button>
            <button class="btn btn-xs" data-lfix="tashkeel" id="ly-fix-tashkeel" type="button">${n(`wand`)}${u(`Keep only sukun + shadda`,`أبقِ السكون والشدة فقط`)}</button>
            <span class="spacer"></span>
            <button class="btn btn-sm btn-ghost" id="ly-ai" type="button">${n(`sparkle`)}${u(`AI lyricist`,`الشاعر الذكي`)}</button>
            <button class="btn btn-sm" id="ly-copy" type="button">${n(`copy`)}${u(`Copy`,`نسخ`)}</button>
          </div>
        </div>
        <textarea class="textarea lyrics" id="ly-text" dir="auto" spellcheck="false" placeholder="[Verse 1 | Sparse Felt Piano, Nylon Guitar | Intimate Close Vocal]&#10;…">${o(f.lyrics)}</textarea>
        <div class="lyrics-stats" id="ly-stats"></div>
      </section>
    </div>
    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="la-h">
        <div class="analysis-top"><div id="ly-score"></div><div><h2 id="la-h">${u(`Lyric analysis`,`تحليل الكلمات`)}</h2><p class="card-sub">${u(`Tags, prosody budget & Arabic phonetics`,`الوسوم وميزانية الوزن والفونولوجيا العربية`)}</p></div></div>
        <div class="structure">
          <div class="row-between"><span class="eyebrow">${u(`Structure map`,`خريطة الهيكل`)}</span><span class="faint small mono">75%</span></div>
          <div class="structure-bar" id="ly-structure"></div>
        </div>
        <div id="ly-findings"></div>
      </section>
    </aside>
  </div>`;let k=r.querySelector(`#ly-text`),j=()=>{let e=T(k.value,p(f));r.querySelector(`#ly-score`).innerHTML=h(k.value.trim()?e.score:null,!1,u(`score`,`النتيجة`));let t=e.metrics,[n,i]=f.mode===`hiphop`?[m.hiphopMin,m.hiphopMax]:[m.wordsMin,m.wordsMax],a=t.words>=n&&t.words<=i?`green`:`yellow`;r.querySelector(`#ly-stats`).innerHTML=`
      <span><b class="${a}">${l(t.words)}</b> ${u(`words`,`كلمة`)} <small class="faint">(${l(n)}–${l(i)})</small></span>
      <span><b class="${t.chars>m.lyricsMax?`red`:``}">${l(t.chars)}</b>/${l(m.lyricsMax)} ${u(`chars`,`حرف`)}</span>
      <span><b>${l(t.lines)}</b> ${u(`sung lines`,`سطر مغنى`)}</span>
      <span><b>${l(t.sections)}</b> ${u(`sections`,`أقسام`)}</span>`;let s=r.querySelector(`#ly-structure`);s.innerHTML=e.timeline.length?e.timeline.map(e=>`<span class="seg-part ${e.isBreak?`is-break`:``} kind-${(e.name.match(/chorus|verse|bridge|intro|outro|pre/i)?.[0]||`x`).toLowerCase()}" style="flex:${Math.max(.6,e.widthPct*100)}" title="${o(e.tag||e.name)} · ${e.lines} ${u(`lines`,`أسطر`)}"><i>${o(e.name)}</i></span>`).join(``)+`<span class="mark-75" aria-hidden="true"></span>`:`<span class="faint small">${u(`Sections appear here as you tag them.`,`تظهر الأقسام هنا عند وسمها.`)}</span>`,r.querySelector(`#ly-findings`).innerHTML=g(e.findings),v.refreshBadges()},M=a(()=>b(f.id,{lyrics:k.value}),150);k.addEventListener(`input`,()=>{j(),M()});let N=(e,t={})=>{k.value=e,b(f.id,{lyrics:e,...t}),j()};r.querySelector(`#ly-struct-insert`).addEventListener(`click`,()=>{let e=r.querySelector(`#ly-struct-select`).value,t=k.value,n=E(e,f.palette,{instrumental:f.instrumental||f.karaoke}),a=t.trim()?`${t.trim()}\n\n${n}`:n;N(a,{blueprint:{...f.blueprint||{},structure:e}}),i(u(`Calibrated structure skeleton inserted`,`تم إدراج هيكل الوسوم المعاير`),`ok`,{label:u(`Undo`,`تراجع`),onClick:()=>N(t)})}),r.querySelector(`#ly-mode`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-mode]`);t&&(b(f.id,{mode:t.dataset.mode}),r.querySelectorAll(`#ly-mode button`).forEach(e=>e.classList.toggle(`on`,e===t)),j())}),r.querySelector(`#ly-tags`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-tag], [data-rawtag]`);if(!t)return;let n=t.dataset.rawtag||w[Number(t.dataset.tag)],r=k.selectionStart??k.value.length,i=k.value.slice(0,r),a=k.value.slice(r),o=`${i&&!i.endsWith(`

`)?i.endsWith(`
`)?`
`:`

`:``}${n}\n`;k.value=i+o+a;let s=(i+o).length;k.focus(),k.setSelectionRange(s,s),b(f.id,{lyrics:k.value}),j()}),r.addEventListener(`click`,e=>{let n=e.target.closest(`[data-lfix]`);if(!n)return;let r=k.value;n.dataset.lfix===`commas`&&N(t(k.value)),n.dataset.lfix===`stretch`&&N(d(k.value)),n.dataset.lfix===`end`&&N(C(k.value)),n.dataset.lfix===`tashkeel`&&N(c(k.value)),i(u(`Fix applied`,`تم تطبيق الإصلاح`),`ok`,{label:u(`Undo`,`تراجع`),onClick:()=>N(r)})}),r.querySelector(`#ly-copy`).addEventListener(`click`,e=>_(k.value,u(`Lyrics`,`الكلمات`),e.currentTarget)),r.querySelector(`#ly-ai`).addEventListener(`click`,()=>A(f,k.value,e=>{let t=k.value;N(e),i(u(`Lyrics updated`,`تم تحديث الكلمات`),`ok`,{label:u(`Undo`,`تراجع`),onClick:()=>N(t)})})),j()}function A(e,t,i){if(!f(O))return;let a=``,s=null;r({title:u(`AI lyricist`,`الشاعر الذكي`),wide:!0,body:`
      <div class="seg" id="ai-ly-mode"><button type="button" class="on" data-m="write" id="ai-ly-write">${u(`Write new`,`كتابة جديدة`)}</button><button type="button" data-m="polish" id="ai-ly-polish" ${t.trim()?``:`disabled`}>${u(`Polish current lyrics`,`تنقيح الكلمات الحالية`)}</button></div>
      <div id="ai-ly-write-fields" class="stack">
        <div class="field"><label for="ai-ly-brief">${u(`Story / human scene`,`القصة / المشهد الإنساني`)}</label>
          <textarea class="textarea" id="ai-ly-brief" rows="3" dir="auto" placeholder="${u(`A concrete moment, not a cliché — e.g. he still saves the first good news of the day to tell her, then remembers they broke up.`,`لحظة ملموسة لا كليشيه — مثلاً: لسه بيحوش أول خبر حلو في اليوم عشان يحكيهولها، وبعدين يفتكر إنهم سابوا بعض.`)}">${o(e.notes||``)}</textarea></div>
        <div class="grid-2">
          <div class="field"><label for="ai-ly-dialect">${u(`Dialect`,`اللهجة`)}</label><input class="input" id="ai-ly-dialect" value="${o(S(v,e.language))}" dir="auto" /></div>
          <div class="field"><label for="ai-ly-structure">${u(`Structure`,`الهيكل`)}</label><input class="input" id="ai-ly-structure" value="Intro, Verse 1, Pre-Chorus, Chorus, Verse 2, Chorus, Instrumental Break, Bridge, Final Chorus, Outro" dir="ltr" /></div>
        </div>
      </div>
      <div id="ai-ly-out"></div>`,actions:[{label:u(`Close`,`إغلاق`)},{label:u(`Generate`,`توليد`),kind:`btn-ghost`,onClick:async r=>{let i=r.querySelector(`#ai-ly-mode .on`).dataset.m,c=r.querySelector(`#ai-ly-out`);s?.abort(),s=new AbortController,c.innerHTML=`<div class="row ai-wait"><span class="spinner"></span><span class="muted">${u(`Writing…`,`جارٍ الكتابة…`)}</span></div>`;try{a=await D(i===`polish`?{existing:t,signal:s.signal}:{brief:r.querySelector(`#ai-ly-brief`).value,dialect:r.querySelector(`#ai-ly-dialect`).value,structure:r.querySelector(`#ai-ly-structure`).value,signal:s.signal}),a=d(a.trim().replace(/^```\w*\s*|```$/g,``));let n=T(a,p(e));c.innerHTML=`<div class="copy-block"><div class="copy-head"><span class="eyebrow">${l(n.metrics.words)} ${u(`words`,`كلمة`)} · ${u(`score`,`النتيجة`)} ${l(n.score)}</span></div><pre class="rtl-text" dir="auto">${o(a)}</pre></div>`,r.querySelector(`#modal-action-2`)?.removeAttribute(`disabled`)}catch(e){if(e.name===`AbortError`)return!0;c.innerHTML=`<div class="finding lv-error"><span class="lv">${n(`x`)}</span><span>${o(e.message)}</span><span></span></div>`}return!0}},{label:u(`Replace lyrics`,`استبدل الكلمات`),kind:`btn-primary`,onClick:()=>{if(a)i(a);else return!0}}],onMount:e=>{e.querySelector(`#modal-action-2`)?.setAttribute(`disabled`,``),e.querySelector(`#ai-ly-mode`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-m]`);n&&!n.disabled&&(e.querySelectorAll(`#ai-ly-mode button`).forEach(e=>e.classList.toggle(`on`,e===n)),e.querySelector(`#ai-ly-write-fields`).style.display=n.dataset.m===`write`?``:`none`)})}}).addEventListener(`close`,()=>s?.abort(),{once:!0})}export{k as render};