import{$ as e,A as t,M as n,O as r,Pt as i,R as a,Ut as o,V as s,a as c,g as l,i as u,j as d,jt as f,m as p,n as m,o as h,u as g}from"./index-WiVp3dQv.js";function _(e){let t=e.settings;return[`Mode: Custom`,`Model: ${i[t.model]?.name||t.model}`,`Variety: ${o[Number(t.variety)]?.code||t.variety}`,`Max Mode: ${t.maxMode?`On`:`Off`}`,`Style Influence: ${t.styleInf??`—`}%`,`Weirdness: ${t.weirdness??`—`}%`,t.audioInf==null?null:`Audio Influence: ${t.audioInf}%`,`Duration: ${t.duration||`Auto`}`,`Instrumental: ${e.instrumental?`On`:`Off`}`].filter(Boolean)}function v(i,o,v){let y={},b=null,x=()=>[`# ${o.title||`Untitled`}`,``,`## Style of Music`,o.style||`—`,``,`## Exclude Styles`,o.exclude||`—`,``,...o.instrumental?[]:[`## Lyrics`,o.lyrics||`—`,``],`## Settings`,..._(o),``,`— Suno Assistant Manager · ${new Date().toISOString().slice(0,10)}`].join(`
`),S=()=>{b=l(o);let e=h(b.st.findings),c=h(b.ly.findings),v=h(b.setFindings),S=(e.error||0)+(o.instrumental?0:c.error||0)+(v.error||0),C=(e.warn||0)+(o.instrumental?0:c.warn||0)+(v.warn||0),w=_(o),T=[{id:`title`,en:`Song Title`,ar:`عنوان الأغنية`,text:o.title||``,rtl:!0},{id:`style`,en:`Style of Music`,ar:`صندوق الأسلوب`,text:o.style,meta:`${a(o.style.length)} / ${a(f.styleMax)}`},{id:`exclude`,en:`Exclude Styles`,ar:`الاستبعادات`,text:o.exclude},...o.instrumental?[]:[{id:`lyrics`,en:`Lyrics`,ar:`الكلمات`,text:o.lyrics,rtl:!0,meta:`${a(o.lyrics.length)} / ${a(f.lyricsMax)}`}]];y=Object.fromEntries(T.map(e=>[e.id,e]));let E=[...b.st.findings,...o.instrumental?[]:b.ly.findings,...b.setFindings].filter(e=>e.level===`error`||e.level===`warn`);i.innerHTML=`
    <div class="pack-layout">
      <section class="card preflight ${S?`has-errors`:C?`has-warns`:`is-clear`}" aria-labelledby="pf-h">
        <div class="preflight-main">
          <span class="pf-icon">${n(S?`alert`:`check`)}</span>
          <div><h2 id="pf-h">${S?s(`${S} blocking issue${S>1?`s`:``} before you press Create`,`${a(S)} مشكلة حرجة قبل الضغط على Create`):C?s(`Ready, with a few warnings`,`جاهزة مع بعض التحذيرات`):s(`Cleared for generation`,`جاهزة للتوليد`)}</h2>
            <p class="card-sub">${d(g(m,o.language))} · ${d(g(u,o.route))} · ${s(`Paste each block into its matching field in Suno Custom Mode.`,`الصق كل كتلة في الحقل المطابق في Custom Mode.`)}</p></div>
        </div>
        <div class="row">
          <button class="btn btn-primary" id="pk-copy-all" type="button">${n(`copy`)}${s(`Copy all`,`نسخ الكل`)}</button>
          <button class="btn btn-ghost" id="pk-txt" type="button">${n(`download`)}.txt</button>
          <button class="btn btn-ghost" id="pk-json" type="button">${n(`download`)}.json</button>
        </div>
        ${S||C?`<details class="pf-details"><summary id="pk-toggle-issues">${s(`Show issues`,`اعرض المشكلات`)}</summary>${p(E,{showPass:!1})}</details>`:``}
      </section>

      <div class="pack-grid">
        <div class="stack">
          ${T.map(e=>`
          <div class="copy-block pack-block">
            <div class="copy-head"><span class="eyebrow">${s(e.en,e.ar)}${e.meta?` <span class="faint mono">${e.meta}</span>`:``}</span>
              <button class="btn btn-xs" data-copy="${e.id}" id="pk-copy-${e.id}" type="button" ${e.text?``:`disabled`}>${n(`copy`)}${s(`Copy`,`نسخ`)}</button></div>
            <pre class="${e.rtl?`rtl-text`:``}" dir="${e.rtl?`auto`:`ltr`}">${e.text?d(e.text):`<span class="faint">${s(`Empty`,`فارغ`)}</span>`}</pre>
          </div>`).join(``)}
        </div>
        <aside class="stack">
          <section class="card" aria-labelledby="pk-set-h">
            <div class="card-head"><h3 id="pk-set-h">${n(`sliders`)}${s(`Settings checklist`,`قائمة الإعدادات`)}</h3>
              <a class="btn btn-xs btn-ghost" href="#/song/${d(o.id)}/settings" id="pk-edit-settings">${n(`edit`)}${s(`Edit`,`تعديل`)}</a></div>
            <ul class="checklist" id="pk-checklist">
              ${w.map((e,t)=>`<li><label class="pipe-check"><input type="checkbox" id="pk-chk-${t}" /><span class="pipe-box">${n(`check`)}</span></label><span class="mono">${d(e)}</span></li>`).join(``)}
            </ul>
          </section>
          <section class="card" aria-labelledby="pk-ritual-h">
            <div class="card-head"><h3 id="pk-ritual-h">${n(`play`)}${s(`Press ritual`,`طقس الضغط`)}</h3></div>
            <ol class="ritual">
              <li>${s(`Use Custom Mode in Chrome; paste Title, Style, Exclude and Lyrics.`,`استخدم Custom Mode على Chrome والصق العنوان والأسلوب والاستبعادات والكلمات.`)}</li>
              <li>${s(`Confirm Variety is Off before anything else.`,`تأكد أن Variety مغلق قبل أي شيء.`)}</li>
              <li>${s(`Prefer the 06:00–11:00 UTC window for finals.`,`فضّل نافذة 06:00–11:00 UTC للنسخ النهائية.`)}</li>
              <li>${s(`Listen to both versions fully before touching the prompt — then log them in Takes.`,`استمع للنسختين كاملتين قبل تعديل النص — ثم سجّلهما في النسخ.`)}</li>
            </ol>
            <div class="row"><a class="btn btn-sm" href="https://suno.com/create" target="_blank" rel="noopener" id="pk-open-suno">${n(`external`)}${s(`Open Suno Create`,`افتح Suno Create`)}</a>
              <a class="btn btn-sm btn-ghost" href="#/song/${d(o.id)}/takes" id="pk-go-takes">${n(`takes`)}${s(`Log the take`,`سجّل النسخة`)}</a></div>
          </section>
        </aside>
      </div>
    </div>`;let D=(o.title||`song`).replace(/[^\p{L}\p{N}]+/gu,`-`).replace(/^-|-$/g,``).slice(0,40)||`song`;i.querySelector(`#pk-copy-all`).addEventListener(`click`,()=>r(x(),s(`Paste pack`,`حزمة اللصق`))),i.querySelector(`#pk-txt`).addEventListener(`click`,()=>t(`${D}.txt`,x())),i.querySelector(`#pk-json`).addEventListener(`click`,()=>t(`${D}.json`,JSON.stringify(o,null,2),`application/json`))};i.addEventListener(`click`,t=>{let n=t.target.closest(`[data-copy]`);if(n){let t=y[n.dataset.copy];if(!t)return;r(t.text,s(t.en,t.ar)),t.id===`style`&&e(o.id,e=>{e.pipeline={...e.pipeline,style:e.pipeline.style||b.st.score>=85}})}}),c(i,o,()=>{S(),v?.refreshBadges?.()}),S()}export{v as render};