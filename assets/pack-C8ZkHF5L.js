import{F as e,N as t,P as n,V as r,W as i,_ as a,a as o,fn as s,h as c,hn as l,i as u,j as d,kt as f,n as p,nt as m,o as h,u as g,wn as _}from"./index-CzBRNmJx.js";function v(e){let t=e.settings,n=f.find(e=>e.id===t.scenario);return[n?`Scenario: ${n.code} · ${n.label.en}`:null,`Mode: ${n?.mode||`Custom`}`,`Model: ${l[t.model]?.name||t.model}`,`Variety: ${_[Number(t.variety)]?.code||t.variety}`,`Max Mode: ${t.maxMode?`On`:`Off`}`,`Style Influence: ${t.styleInf??`—`}%`,`Weirdness: ${t.weirdness??`—`}%`,t.audioInf==null?null:`Audio Influence: ${t.audioInf}%`,`Duration: ${t.duration||`Auto`}`,`Instrumental: ${e.instrumental?`On`:`Off`}`].filter(Boolean)}function y(l,f,_){let y={},b=null,x=()=>[`# ${f.title||`Untitled`}`,``,`## Style of Music`,f.style||`—`,``,`## Exclude Styles`,f.exclude||`—`,``,...f.instrumental?[]:[`## Lyrics`,f.lyrics||`—`,``],`## Settings`,...v(f),``,`— Suno Assistant Manager · ${new Date().toISOString().slice(0,10)}`].join(`
`),S=()=>{b=a(f);let o=h(b.st.findings),m=h(b.ly.findings),_=h(b.setFindings),S=(o.error||0)+(f.instrumental?0:m.error||0)+(_.error||0),C=(o.warn||0)+(f.instrumental?0:m.warn||0)+(_.warn||0),w=v(f),T=[{id:`title`,en:`Song Title`,ar:`عنوان الأغنية`,text:f.title||``,rtl:!0},{id:`style`,en:`Style of Music`,ar:`صندوق الأسلوب`,text:f.style,meta:`${r(f.style.length)} / ${r(s.styleMax)}`},{id:`exclude`,en:`Exclude Styles`,ar:`الاستبعادات`,text:f.exclude},...f.instrumental?[]:[{id:`lyrics`,en:`Lyrics`,ar:`الكلمات`,text:f.lyrics,rtl:!0,meta:`${r(f.lyrics.length)} / ${r(s.lyricsMax)}`}]];y=Object.fromEntries(T.map(e=>[e.id,e]));let E=[...b.st.findings,...f.instrumental?[]:b.ly.findings,...b.setFindings].filter(e=>e.level===`error`||e.level===`warn`);l.innerHTML=`
    <div class="pack-layout">
      <section class="card preflight ${S?`has-errors`:C?`has-warns`:`is-clear`}" aria-labelledby="pf-h">
        <div class="preflight-main">
          <span class="pf-icon">${e(S?`alert`:`check`)}</span>
          <div><h2 id="pf-h">${S?i(`${S} blocking issue${S>1?`s`:``} before you press Create`,`${r(S)} مشكلة حرجة قبل الضغط على Create`):C?i(`Ready, with a few warnings`,`جاهزة مع بعض التحذيرات`):i(`Cleared for generation`,`جاهزة للتوليد`)}</h2>
            <p class="card-sub">${n(g(p,f.language))} · ${n(g(u,f.route))} · ${i(`Paste each block into its matching field in Suno Custom Mode.`,`الصق كل كتلة في الحقل المطابق في Custom Mode.`)}</p></div>
        </div>
        <div class="row">
          <button class="btn btn-primary" id="pk-copy-all" type="button">${e(`copy`)}${i(`Copy all`,`نسخ الكل`)}</button>
          <button class="btn btn-ghost" id="pk-txt" type="button">${e(`download`)}.txt</button>
          <button class="btn btn-ghost" id="pk-json" type="button">${e(`download`)}.json</button>
        </div>
        ${S||C?`<details class="pf-details"><summary id="pk-toggle-issues">${i(`Show issues`,`اعرض المشكلات`)}</summary>${c(E,{showPass:!1})}</details>`:``}
      </section>

      <div class="pack-grid">
        <div class="stack">
          ${T.map(t=>`
          <div class="copy-block pack-block">
            <div class="copy-head"><span class="eyebrow">${i(t.en,t.ar)}${t.meta?` <span class="faint mono">${t.meta}</span>`:``}</span>
              <button class="btn btn-xs" data-copy="${t.id}" id="pk-copy-${t.id}" type="button" ${t.text?``:`disabled`}>${e(`copy`)}${i(`Copy`,`نسخ`)}</button></div>
            <pre class="${t.rtl?`rtl-text`:``}" dir="${t.rtl?`auto`:`ltr`}">${t.text?n(t.text):`<span class="faint">${i(`Empty`,`فارغ`)}</span>`}</pre>
          </div>`).join(``)}
        </div>
        <aside class="stack">
          <section class="card" aria-labelledby="pk-set-h">
            <div class="card-head"><h3 id="pk-set-h">${e(`sliders`)}${i(`Settings checklist`,`قائمة الإعدادات`)}</h3>
              <a class="btn btn-xs btn-ghost" href="#/song/${n(f.id)}/settings" id="pk-edit-settings">${e(`edit`)}${i(`Edit`,`تعديل`)}</a></div>
            <ul class="checklist" id="pk-checklist">
              ${w.map((t,r)=>`<li><label class="pipe-check"><input type="checkbox" id="pk-chk-${r}" /><span class="pipe-box">${e(`check`)}</span></label><span class="mono">${n(t)}</span></li>`).join(``)}
            </ul>
          </section>
          <section class="card" aria-labelledby="pk-ritual-h">
            <div class="card-head"><h3 id="pk-ritual-h">${e(`play`)}${i(`Press ritual`,`طقس الضغط`)}</h3></div>
            <ol class="ritual">
              <li>${i(`Use Custom Mode in Chrome; paste Title, Style, Exclude and Lyrics.`,`استخدم Custom Mode على Chrome والصق العنوان والأسلوب والاستبعادات والكلمات.`)}</li>
              <li>${i(`Confirm Variety is Off before anything else.`,`تأكد أن Variety مغلق قبل أي شيء.`)}</li>
              <li>${i(`Prefer the 06:00–11:00 UTC window for finals.`,`فضّل نافذة 06:00–11:00 UTC للنسخ النهائية.`)}</li>
              <li>${i(`Listen to both versions fully before touching the prompt — then log them in Takes.`,`استمع للنسختين كاملتين قبل تعديل النص — ثم سجّلهما في النسخ.`)}</li>
            </ol>
            <div class="row"><a class="btn btn-sm" href="https://suno.com/create" target="_blank" rel="noopener" id="pk-open-suno">${e(`external`)}${i(`Open Suno Create`,`افتح Suno Create`)}</a>
              <a class="btn btn-sm btn-ghost" href="#/song/${n(f.id)}/takes" id="pk-go-takes">${e(`takes`)}${i(`Log the take`,`سجّل النسخة`)}</a></div>
          </section>
        </aside>
      </div>
    </div>`;let D=(f.title||`song`).replace(/[^\p{L}\p{N}]+/gu,`-`).replace(/^-|-$/g,``).slice(0,40)||`song`;l.querySelector(`#pk-copy-all`).addEventListener(`click`,()=>d(x(),i(`Paste pack`,`حزمة اللصق`))),l.querySelector(`#pk-txt`).addEventListener(`click`,()=>t(`${D}.txt`,x())),l.querySelector(`#pk-json`).addEventListener(`click`,()=>t(`${D}.json`,JSON.stringify(f,null,2),`application/json`))};l.addEventListener(`click`,e=>{let t=e.target.closest(`[data-copy]`);if(t){let e=y[t.dataset.copy];if(!e)return;d(e.text,i(e.en,e.ar)),e.id===`style`&&m(f.id,e=>{e.pipeline={...e.pipeline,style:e.pipeline.style||b.st.score>=85}})}}),o(l,f,()=>{S(),_?.refreshBadges?.()}),S()}export{y as render};