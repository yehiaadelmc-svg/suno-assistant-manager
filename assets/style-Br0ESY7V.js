import{$ as e,At as t,Ct as n,Dt as r,F as i,Lt as a,M as o,N as s,O as c,P as l,R as u,St as d,Tt as f,V as p,_ as m,_t as h,bt as g,c as _,ct as v,dt as y,gt as b,h as ee,ht as x,j as S,jt as C,k as w,kt as T,lt as E,m as te,mt as D,pt as O,st as ne,ut as k,vt as A,wt as j,yt as M}from"./index-WiVp3dQv.js";import{i as N,n as P}from"./library-CCteQvDF.js";import{n as F,t as I}from"./ai-DzdraiAs.js";function L(e){s({title:p(`Load a prompt from the library`,`حمّل أمراً من المكتبة`),wide:!0,body:`<label class="input-icon">${o(`search`)}<input class="input" id="lp-search" type="search" placeholder="${p(`Search 800 prompts — genre, instrument, mood…`,`ابحث في ٨٠٠ أمر — نوع، آلة، مزاج…`)}" autocomplete="off" /></label>
      <div id="lp-results" class="lp-results"><div class="view-loading"><span class="spinner"></span></div></div>`,onMount:async t=>{let n=t.querySelector(`#lp-search`),r=t.querySelector(`#lp-results`),i;try{i=await P()}catch(e){r&&(r.innerHTML=`<p class="small red">${S(p(`Could not load prompt library`,`تعذر تحميل مكتبة الأوامر`))}: ${S(e.message)}</p>`);return}if(!t.open)return;let a=()=>{let e=n.value.trim().toLowerCase().split(/\s+/).filter(Boolean),t=i.prompts.filter(t=>e.every(e=>t.search.includes(e))).slice(0,40);r.innerHTML=t.length?t.map(e=>`
          <button type="button" class="lp-item" data-id="${e.id}" id="lp-${e.id}">
            <span class="row-between"><strong>${S(e.title)}</strong><span class="faint mono small">${u(e.chars)}</span></span>
            <span class="faint small">${S(i.catMap[e.cat].name)}</span>
            <span class="lp-text mono" dir="ltr">${S(e.text)}</span>
          </button>`).join(``):`<p class="faint">${p(`No prompts match.`,`لا توجد أوامر مطابقة.`)}</p>`};a(),n.focus(),n.addEventListener(`input`,a),r.addEventListener(`click`,n=>{let r=n.target.closest(`[data-id]`);if(!r)return;let a=i.prompts.find(e=>e.id===r.dataset.id);e(a,i.catMap[a.cat],N(a)),t.close()})}})}var re=[`autotune`,`harsh distortion`,`muddy low-mids`,`EDM drop`,`trap hi-hats`,`lo-fi hiss`,`harsh clipping`,`mumble`,`spoken word`];function R(s,_,N){let P=`genre`,F=`all`,I=!0,R={...ne,..._.palette||{}};s.innerHTML=`
  <div class="style-layout">
    <div class="stack">
      <section class="card palette-rack" id="palette-rack" aria-labelledby="pal-h">
        <div class="card-head pal-head">
          <div>
            <h2 id="pal-h">${o(`bolt`)}${p(`Sonic Palette · Genre, Guitars & Strings`,`اللوحة الصوتية · النوع والجيتار والوتريات`)}</h2>
            <p class="card-sub">${p(`Choose a genre blueprint, guitar kind & playing style, and strings section & bowing.`,`اختر قالب النوع الموسيقي، ونوع وأسلوب عزف الجيتار، وقسم وأسلوب الوتريات.`)}</p>
          </div>
          <div class="seg" id="pal-lanes" role="tablist" aria-label="${p(`Palette sections`,`أقسام اللوحة الصوتية`)}">
            <button type="button" role="tab" data-lane="genre" id="pal-lane-genre" class="on">${o(`compass`)}${p(`Genres`,`الأنواع`)}</button>
            <button type="button" role="tab" data-lane="guitar" id="pal-lane-guitar">${o(`guitar`)}${p(`Guitars`,`الجيتار`)}</button>
            <button type="button" role="tab" data-lane="strings" id="pal-lane-strings">${o(`strings`)}${p(`Strings`,`الوتريات`)}</button>
          </div>
        </div>
        <div id="pal-body" class="pal-body"></div>
        <div id="pal-foot" class="pal-foot"></div>
      </section>

      <section class="card" aria-labelledby="st-h">
        <div class="card-head">
          <div><h2 id="st-h">${o(`sliders`)}${p(`Style of Music`,`صندوق الأسلوب`)}</h2><p class="card-sub">${p(`Custom Mode · ${C.styleMin}–${C.styleIdeal} characters · weight decays left to right`,`Custom Mode · ${u(C.styleMin)}–${u(C.styleIdeal)} حرفاً · الوزن يتناقص من اليسار لليمين`)}</p></div>
          <div class="row">
            <button class="btn btn-sm btn-ghost" id="st-library" type="button">${o(`library`)}${p(`Library`,`المكتبة`)}</button>
            <button class="btn btn-sm btn-ghost" id="st-ai" type="button">${o(`sparkle`)}${p(`AI draft`,`مسودة بالذكاء`)}</button>
            <button class="btn btn-sm" id="st-copy" type="button">${o(`copy`)}${p(`Copy`,`نسخ`)}</button>
          </div>
        </div>
        <textarea class="textarea code" id="st-style" rows="7" spellcheck="false" dir="ltr" placeholder="Late-night neo-soul studio ballad, warm close-miked lead vocal; laid-back behind-the-beat rimshot and kick locked with gliding fingerstyle bass; conversational Egyptian Arabic phrasing…">${S(_.style)}</textarea>
        <div class="meter-wrap">
          <div class="meter" id="st-meter" aria-hidden="true">
            <span class="zone" style="inset-inline-start:${C.styleMin/C.styleMax*100}%; width:${(C.styleIdeal-C.styleMin)/C.styleMax*100}%"></span>
            <span class="fill" id="st-fill"></span>
            <span class="tick" style="inset-inline-start:${C.styleFloor/C.styleMax*100}%"></span>
          </div>
          <div class="meter-labels"><span>0</span><span>${C.styleFloor}</span><span>${C.styleMin}</span><span>${C.styleIdeal}</span><span>${C.styleMax}</span></div>
        </div>
        <div class="front-window" id="st-front" dir="ltr"></div>
        <div class="row quick-fixes">
          <button class="btn btn-xs" data-fix="scrub-forbidden" id="st-fix-forbidden" type="button">${o(`wand`)}${p(`Clean forbidden terms`,`تنظيف المحظورات`)}</button>
          <button class="btn btn-xs" data-fix="append-spectral" id="st-fix-spectral" type="button">${o(`wand`)}${p(`Append v6 spectral clause`,`أضف جملة التعويض الطيفي`)}</button>
          <button class="btn btn-xs" data-fix="move-negations" id="st-fix-neg" type="button">${o(`wand`)}${p(`Move negations to Exclude`,`انقل النفي إلى الاستبعاد`)}</button>
          ${_.karaoke?`<button class="btn btn-xs" data-fix="karaoke-phrase" id="st-fix-kara" type="button">${o(`wand`)}${p(`Insert -1 accompaniment wording`,`أدرج صياغة المرافقة -1`)}</button>`:``}
        </div>
      </section>

      <section class="card" aria-labelledby="ex-h">
        <div class="card-head">
          <div><h2 id="ex-h">${o(`shield`)}${p(`Exclude Styles`,`الاستبعادات Exclude Styles`)}</h2><p class="card-sub">${p(`Bare nouns, no “no”. 2–4 decisive items.`,`أسماء مجردة بلا no. من ٢ إلى ٤ عناصر حاسمة.`)}</p></div>
          <button class="btn btn-sm" id="ex-copy" type="button">${o(`copy`)}${p(`Copy`,`نسخ`)}</button>
        </div>
        <textarea class="textarea code" id="st-exclude" rows="2" spellcheck="false" dir="ltr" placeholder="autotune, harsh distortion">${S(_.exclude)}</textarea>
        <div class="stack-sm ex-suggest">
          <div class="row" id="ex-firewall-row" ${_.route===`firewall`?``:`hidden`}><span class="eyebrow">${p(`Firewall`,`جدار العزل`)}</span><button class="chip" id="ex-add-firewall" data-addex="${T.join(`, `)}" type="button">${o(`plus`)}${T.join(`, `)}</button></div>
          ${_.karaoke?`<div class="row"><span class="eyebrow">-1</span><button class="chip" id="ex-add-karaoke" data-addex="${t.join(`, `)}" type="button">${o(`plus`)}${t.join(`, `)}</button></div>`:``}
          <div class="chips" id="ex-chips">${re.map((e,t)=>`<button class="chip" id="ex-chip-${t}" data-addex="${e}" type="button">${o(`plus`)}${e}</button>`).join(``)}</div>
        </div>
      </section>

      <details class="card composer" id="composer" ${_.style?``:`open`}>
        <summary class="card-head composer-summary" id="composer-toggle">
          <div><h2>${o(`layers`)}${p(`6-slot composer`,`مترجم الخانات الست`)}</h2><p class="card-sub">${p(`Build the brief slot by slot, then apply it to the Style Box.`,`ابنِ الموجز خانة بخانة ثم طبّقه على صندوق الأسلوب.`)}</p></div>
          <span class="chev">${o(`arrow`)}</span>
        </summary>
        <div class="slots">
          ${a.map(e=>`
          <div class="slot" data-slot="${e.id}">
            <div class="slot-head"><span class="slot-n">${u(e.n)}</span><div><strong>${S(i(e.title))}</strong><p class="faint small">${S(i(e.hint))}</p></div></div>
            <textarea class="textarea code slot-input" rows="2" dir="ltr" id="slot-${e.id}" data-slot-input="${e.id}" placeholder="${S(e.placeholder)}">${S(_.slots?.[e.id]||``)}</textarea>
            <div class="chips">${e.chips.map((t,n)=>`<button class="chip" type="button" id="slot-chip-${e.id}-${n}" data-chip="${e.id}" data-val="${S(t)}">${o(`plus`)}${S(t.length>60?t.slice(0,58)+`…`:t)}</button>`).join(``)}</div>
          </div>`).join(``)}
        </div>
        <div class="composer-foot">
          <label class="switch"><input type="checkbox" id="slot-vfirst" ${_.vocalsFirst?`checked`:``} /><span class="track"></span>${p(`Vocals-first override (dense arrangements)`,`قاعدة الصوت أولاً (للتوزيعات الكثيفة)`)}</label>
          <div class="copy-block"><div class="copy-head"><span class="eyebrow">${p(`Preview`,`معاينة`)} · <span id="slot-count">0</span> ${p(`chars`,`حرف`)}</span>
            <button class="btn btn-sm btn-primary" id="slot-apply" type="button">${o(`check`)}${p(`Apply to Style Box`,`طبّق على صندوق الأسلوب`)}</button></div>
            <pre id="slot-preview"></pre></div>
        </div>
      </details>
    </div>

    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="an-h">
        <div class="analysis-top">
          <div id="st-score"></div>
          <div><h2 id="an-h">${p(`Style analysis`,`تحليل الأسلوب`)}</h2><p class="card-sub">${p(`Live checks against the v6 algorithm`,`فحص لحظي وفق خوارزمية v6`)}</p></div>
        </div>
        <dl class="metrics" id="st-metrics"></dl>
        <div id="st-findings"></div>
      </section>
    </aside>
  </div>`;let z=s.querySelector(`#st-style`),B=s.querySelector(`#st-exclude`),V=s.querySelector(`#pal-body`),ae=s.querySelector(`#pal-foot`),H=()=>{let e=s.querySelector(`#ex-firewall-row`);e&&(e.hidden=_.route!==`firewall`);let t=d(z.value,B.value,m(_)),n=z.value.trim().length,r=s.querySelector(`#st-fill`);r.style.width=`${Math.min(100,n/C.styleMax*100)}%`,r.className=`fill ${n>=C.styleMin&&n<=C.styleIdeal?`ok`:n>C.styleIdeal?`over`:``}`;let i=z.value.trim();s.querySelector(`#st-front`).innerHTML=i?`<mark title="${p(`First ${C.styleFloor} characters — highest attention weight`,`أول ${u(C.styleFloor)} حرفاً — أعلى وزن انتباه`)}">${S(i.slice(0,C.styleFloor))}</mark>${S(i.slice(C.styleFloor,260))}${i.length>260?`…`:``}`:`<span class="faint">${p(`The first ${C.styleFloor} characters will be highlighted here — keep genre and voice inside.`,`ستظهر أول ${u(C.styleFloor)} حرفاً مظللة هنا — أبقِ النوع والصوت داخلها.`)}</span>`,s.querySelector(`#st-score`).innerHTML=ee(i?t.score:null,!1,p(`score`,`النتيجة`));let a=t.metrics;s.querySelector(`#st-metrics`).innerHTML=`
      <div><dt>${p(`Characters`,`الأحرف`)}</dt><dd>${u(a.chars)}</dd></div>
      <div><dt>${p(`Sentences`,`الجمل`)}</dt><dd>${u(a.sentences||0)}</dd></div>
      <div><dt>${p(`Players`,`الآلات`)}</dt><dd>${u(a.instruments||0)}</dd></div>
      <div><dt>${p(`Rules`,`القواعد`)}</dt><dd class="${a.forbiddenCount?`red`:i?`green`:``}">${i?a.forbiddenCount?u(a.forbiddenCount):p(`Clean`,`سليم`):`—`}</dd></div>`,s.querySelector(`#st-findings`).innerHTML=te(t.findings),N.refreshBadges()},U=()=>Object.fromEntries(a.map(e=>[e.id,s.querySelector(`#slot-${e.id}`).value])),W=(e={})=>{a.forEach(t=>{let n=s.querySelector(`#slot-${t.id}`);n&&e[t.id]!=null&&(n.value=e[t.id])})},G=s.querySelector(`#slot-vfirst`),K=()=>{let e=j(U(),G.checked);s.querySelector(`#slot-preview`).textContent=e||p(`Fill the slots to compose a brief…`,`املأ الخانات لتركيب الموجز…`),s.querySelector(`#slot-count`).textContent=u(e.length)},q=()=>({style:z.value,exclude:B.value,route:_.route,slots:{..._.slots||{}},palette:{...R},family:_.settings?.family||`polished`}),J=t=>{R={...t.palette},z.value=t.style,B.value=t.exclude,W(t.slots),e(_.id,{style:t.style,exclude:t.exclude,route:t.route,slots:t.slots,palette:{...R},settings:{..._.settings,family:t.family}}),X(),K(),H()},Y=(t,n,r={})=>{t!=null&&(z.value=t),n!=null&&(B.value=n),e(_.id,{style:z.value,exclude:B.value,...r}),H()},X=()=>{s.querySelectorAll(`#pal-lanes [data-lane]`).forEach(e=>{let t=e.dataset.lane===P;e.classList.toggle(`on`,t),e.setAttribute(`aria-selected`,t)});let e=E.find(e=>e.id===R.genre),t=e?e.route:_.route,n=h(R),r=A(R,t,_.karaoke),a=k.find(e=>e.id===R.guitarKind)||k[0],c=y.find(e=>e.id===R.guitarStyle)||y[0],l=D.find(e=>e.id===R.stringSection)||D[0],u=x.find(e=>e.id===R.stringStyle)||x[0];if(P===`genre`){let e=E.filter(e=>F===`all`||e.group===F);V.innerHTML=`
        <div class="pal-bar">
          <div class="chips" id="pal-groups">
            ${v.map(e=>`<button type="button" class="chip ${F===e.id?`on`:``}" data-pal-group="${e.id}" id="pal-grp-${e.id}">${S(p(e.en,e.ar))}</button>`).join(``)}
          </div>
          <label class="switch small"><input type="checkbox" id="pal-sync-rig" ${I?`checked`:``} /><span class="track"></span>${p(`Load recommended guitar & strings`,`تحميل الجيتار والوتريات الموصى بها`)}</label>
        </div>
        <div class="pal-grid" role="listbox" aria-label="${p(`Genre blueprints`,`قوالب الأنواع الموسيقية`)}">
          ${e.map(e=>{let t=R.genre===e.id,n=e.route===`firewall`?`badge-amber`:e.route===`regional`?`badge-blue`:``,r=e.route===`firewall`?p(`Firewall`,`عزل`):e.route===`regional`?p(`Regional`,`إقليمي`):p(`General`,`عام`);return`<button type="button" role="option" aria-selected="${t}" class="pal-tile ${t?`on`:``}" data-pal-genre="${e.id}" id="pal-genre-${e.id}">
              <span class="pal-tile-top"><strong dir="auto">${S(i(e.name))}</strong><span class="badge ${n}">${S(r)}</span></span>
              <small dir="auto">${S(i(e.sub))}</small>
            </button>`}).join(``)}
        </div>`}else if(P===`guitar`){let e=R.guitarKind===`none`;V.innerHTML=`
        <div class="pal-section">
          <span class="eyebrow">${p(`1 · Guitar kind & tone`,`١ · نوع الجيتار وطابعه`)}</span>
          <div class="pal-pills">
            ${k.map(e=>`<button type="button" class="pal-pill ${R.guitarKind===e.id?`on`:``}" data-pal-gk="${e.id}" id="pal-gk-${e.id}">${S(i(e.name))}</button>`).join(``)}
          </div>
        </div>
        <div class="pal-section ${e?`is-disabled`:``}">
          <span class="eyebrow">${p(`2 · Playing style (ADSR articulation)`,`٢ · أسلوب العزف والنطق الحركي`)}</span>
          <div class="pal-pills">
            ${y.map(t=>`<button type="button" class="pal-pill ${R.guitarStyle===t.id?`on`:``}" data-pal-gs="${t.id}" id="pal-gs-${t.id}" ${e?`disabled`:``}>${S(i(t.name))}</button>`).join(``)}
          </div>
        </div>
        <div class="pal-section ${e?`is-disabled`:``}">
          <span class="eyebrow">${p(`3 · Mix placement (1–3 kHz vocal pocket protection)`,`٣ · التموضع الزمني (حماية جيب الغناء 1–3 kHz)`)}</span>
          <div class="pal-pills">
            ${O.map(t=>`<button type="button" class="pal-pill ${R.guitarWhere===t.id?`on`:``}" data-pal-gw="${t.id}" id="pal-gw-${t.id}" ${e?`disabled`:``}>${S(i(t.name))}</button>`).join(``)}
          </div>
        </div>
        <div class="pal-clause">
          <code dir="ltr">${n?S(n):`<span class="faint">${p(`Pick a guitar kind above to preview its kinetic v6 clause…`,`اختر نوع جيتار بالأعلى لمعاينة صياغته الحركية لـ v6…`)}</span>`}</code>
          <button type="button" class="btn btn-xs" id="pal-inject-guitar" ${e?`disabled`:``}>${o(`plus`)}${p(`Inject guitar only`,`أدرج الجيتار فقط`)}</button>
        </div>`}else{let e=R.stringSection===`none`;V.innerHTML=`
        <div class="pal-section">
          <span class="eyebrow">${p(`1 · Strings section & ensemble size`,`١ · قسم الوتريات وحجم الفرقة`)}</span>
          <div class="pal-pills">
            ${D.map(e=>`<button type="button" class="pal-pill ${R.stringSection===e.id?`on`:``}" data-pal-ss="${e.id}" id="pal-ss-${e.id}">${S(i(e.name))}</button>`).join(``)}
          </div>
        </div>
        <div class="pal-section ${e?`is-disabled`:``}">
          <span class="eyebrow">${p(`2 · Bowing & articulation style`,`٢ · أسلوب القوس والتعبير`)}</span>
          <div class="pal-pills">
            ${x.map(t=>`<button type="button" class="pal-pill ${R.stringStyle===t.id?`on`:``}" data-pal-st="${t.id}" id="pal-st-${t.id}" ${e?`disabled`:``}>${S(i(t.name))}</button>`).join(``)}
          </div>
        </div>
        <div class="pal-section ${e?`is-disabled`:``}">
          <span class="eyebrow">${p(`3 · Mix placement (1–3 kHz vocal pocket protection)`,`٣ · التموضع الزمني (حماية جيب الغناء 1–3 kHz)`)}</span>
          <div class="pal-pills">
            ${O.map(t=>`<button type="button" class="pal-pill ${R.stringWhere===t.id?`on`:``}" data-pal-sw="${t.id}" id="pal-sw-${t.id}" ${e?`disabled`:``}>${S(i(t.name))}</button>`).join(``)}
          </div>
        </div>
        <div class="pal-clause">
          <code dir="ltr">${r?S(r):`<span class="faint">${p(`Pick a strings section above to preview its kinetic v6 clause…`,`اختر قسم وتريات بالأعلى لمعاينة صياغته الحركية لـ v6…`)}</span>`}</code>
          <button type="button" class="btn btn-xs" id="pal-inject-strings" ${e?`disabled`:``}>${o(`plus`)}${p(`Inject strings only`,`أدرج الوتريات فقط`)}</button>
        </div>`}let d=M(R,_.karaoke),f=e?i(e.name):p(`Custom genre`,`نوع مخصص`),m=a.id===`none`?p(`No guitar`,`بدون جيتار`):`${i(a.name)} · ${i(c.name)}`,g=l.id===`none`?p(`No strings`,`بدون وتريات`):`${i(l.name)} · ${i(u.name)}`;ae.innerHTML=`
      ${d?`<div class="finding lv-warn pal-warn"><span class="lv">${o(`alert`)}</span><span>${S(i(d))}</span><span></span></div>`:``}
      <div class="pal-foot-bar">
        <div class="chips pal-summary">
          <button type="button" class="chip ${e?`on`:``}" data-lane="genre" id="pal-sum-genre">${o(`compass`)}<span>${S(f)}</span></button>
          <button type="button" class="chip ${a.id===`none`?``:`on`}" data-lane="guitar" id="pal-sum-guitar">${o(`guitar`)}<span>${S(m)}</span></button>
          <button type="button" class="chip ${l.id===`none`?``:`on`}" data-lane="strings" id="pal-sum-strings">${o(`strings`)}<span>${S(g)}</span></button>
        </div>
        <div class="row">
          ${e?.libCat?`<a class="btn btn-sm btn-ghost" href="#/library?cat=${e.libCat}" id="pal-lib-cat">${o(`library`)}${p(`20 family prompts`,`٢٠ أمراً من العائلة`)}</a>`:``}
          <button type="button" class="btn btn-sm btn-primary" id="pal-apply-all">${o(`check`)}${p(`Apply blueprint to Style Box`,`طبّق القالب على صندوق الأسلوب`)}</button>
        </div>
      </div>`},Z=()=>e(_.id,{palette:{...R}});s.querySelector(`#palette-rack`).addEventListener(`change`,e=>{e.target.id===`pal-sync-rig`&&(I=e.target.checked)}),s.querySelector(`#palette-rack`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-lane]`);if(t){P=t.dataset.lane,X();return}let n=e.target.closest(`[data-pal-group]`);if(n){F=n.dataset.palGroup,X();return}let r=e.target.closest(`[data-pal-genre]`);if(r){let e=r.dataset.palGenre;if(R.genre===e)R.genre=``;else{R.genre=e;let t=E.find(t=>t.id===e);t&&I&&Object.assign(R,t.defaults)}Z(),X();return}let i=e.target.closest(`[data-pal-gk]`);if(i){R.guitarKind=i.dataset.palGk,Z(),X();return}let a=e.target.closest(`[data-pal-gs]`);if(a){R.guitarStyle=a.dataset.palGs,Z(),X();return}let o=e.target.closest(`[data-pal-gw]`);if(o){R.guitarWhere=o.dataset.palGw,Z(),X();return}let s=e.target.closest(`[data-pal-ss]`);if(s){R.stringSection=s.dataset.palSs,Z(),X();return}let c=e.target.closest(`[data-pal-st]`);if(c){R.stringStyle=c.dataset.palSt,Z(),X();return}let u=e.target.closest(`[data-pal-sw]`);if(u)R.stringWhere=u.dataset.palSw,Z(),X();else if(e.target.closest(`#pal-inject-guitar`)){let e=h(R);if(!e)return;let t=q(),n=g(z.value,e,`guitar`);Y(n,null,{palette:{...R}}),l(p(`Guitar clause injected into Style Box`,`تم إدراج صياغة الجيتار في صندوق الأسلوب`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(t)})}else if(e.target.closest(`#pal-inject-strings`)){let e=E.find(e=>e.id===R.genre),t=A(R,e?e.route:_.route,_.karaoke);if(!t)return;let n=q(),r=g(z.value,t,`strings`);Y(r,null,{palette:{...R}}),l(p(`Strings clause injected into Style Box`,`تم إدراج صياغة الوتريات في صندوق الأسلوب`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(n)})}else if(e.target.closest(`#pal-apply-all`)){let e=q(),t=b(_,R);W(t.slots),Y(t.style,t.exclude,{palette:{...R},slots:t.slots,route:t.route,settings:{..._.settings,family:t.family}}),K(),l(p(`Sonic blueprint applied to Style Box`,`تم تطبيق القالب الصوتي على صندوق الأسلوب`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(e)})}});let Q=w(()=>e(_.id,{style:z.value,exclude:B.value}),120);z.addEventListener(`input`,()=>{H(),Q()}),B.addEventListener(`input`,()=>{H(),Q()});let oe=e=>{let t=q(),r=n({style:z.value,exclude:B.value},e);Y(r.style,r.exclude),l(p(`Fix applied`,`تم تطبيق الإصلاح`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(t)})};s.addEventListener(`click`,e=>{let t=e.target.closest(`[data-fix]`);if(t){oe(t.dataset.fix);return}let n=e.target.closest(`[data-addex]`);if(n){Y(null,f(B.value,r(n.dataset.addex)));return}let i=e.target.closest(`[data-chip]`);if(i){let e=s.querySelector(`#slot-${i.dataset.chip}`),t=e.value.trim().replace(/[,;.\s]+$/,``);e.value=t?`${t}, ${i.dataset.val}`:i.dataset.val,e.dispatchEvent(new Event(`input`))}});let $=w(()=>e(_.id,{slots:U(),vocalsFirst:G.checked}),150);s.querySelectorAll(`[data-slot-input]`).forEach(e=>e.addEventListener(`input`,()=>{K(),$()})),G.addEventListener(`change`,()=>{K(),$()}),s.querySelector(`#slot-apply`).addEventListener(`click`,()=>{let e=j(U(),G.checked);if(!e){l(p(`Fill at least one slot first`,`املأ خانة واحدة على الأقل`),`err`);return}let t=q();Y(e,null),z.scrollIntoView({behavior:`smooth`,block:`center`}),l(p(`Style Box updated from slots`,`تم تحديث صندوق الأسلوب من الخانات`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(t)})}),s.querySelector(`#st-copy`).addEventListener(`click`,e=>c(z.value,`Style Box`,e.currentTarget)),s.querySelector(`#ex-copy`).addEventListener(`click`,e=>c(B.value,`Exclude Styles`,e.currentTarget)),s.querySelector(`#st-library`).addEventListener(`click`,()=>L((e,t,n)=>{let i=q();Y(e.text,f(B.value,r(t.exclude)),{sourcePromptId:e.id,..._.route===`general`&&n!==`general`?{route:n}:{}}),l(p(`Prompt loaded — tune it to your song`,`تم تحميل الأمر — عدّله ليناسب أغنيتك`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(i)})})),s.querySelector(`#st-ai`).addEventListener(`click`,()=>ie(_,e=>{let t=q();Y(e.style,f(B.value,r(e.exclude))),e.slots&&(W(e.slots),K(),$()),l(p(`AI draft applied`,`تم تطبيق المسودة`),`ok`,{label:p(`Undo`,`تراجع`),onClick:()=>J(t)})})),X(),H(),K()}function ie(e,t){if(!_(I))return;let n=null,r=null;s({title:p(`AI Style Box draft`,`مسودة صندوق الأسلوب بالذكاء`),wide:!0,body:`
      <div class="field"><label for="ai-idea">${p(`Describe the song (any language)`,`صِف الأغنية (بأي لغة)`)}</label>
        <textarea class="textarea" id="ai-idea" rows="4" dir="auto" placeholder="${p(`e.g. A late-night Kuwaiti or Egyptian love song, intimate close-miked vocal, jazzy piano and a violin solo in the middle…`,`مثلاً: أغنية حب كويتية أو مصرية ليلية، صوت حميمي قريب، بيانو جازي وصولو كمان في المنتصف…`)}">${S(e.notes||``)}</textarea></div>
      <div id="ai-out"></div>`,actions:[{label:p(`Close`,`إغلاق`)},{label:`${p(`Generate`,`توليد`)}`,kind:`btn-ghost`,onClick:async t=>{let i=t.querySelector(`#ai-out`),a=t.querySelector(`#ai-idea`).value.trim();if(!a)return l(p(`Describe the song first`,`صِف الأغنية أولاً`),`err`),!0;r?.abort(),r=new AbortController,i.innerHTML=`<div class="row ai-wait"><span class="spinner"></span><span class="muted">${p(`Drafting with Gemini…`,`جارٍ الكتابة عبر Gemini…`)}</span></div>`;try{n=await F({idea:a,route:e.route,voiceAttached:e.voiceAttached,instrumental:e.instrumental,karaoke:e.karaoke,signal:r.signal});let o=d(n.style,n.exclude,m(e));i.innerHTML=`
            <div class="copy-block"><div class="copy-head"><span class="eyebrow">Style · ${u(n.style.length)} · ${p(`score`,`النتيجة`)} ${u(o.score)}</span></div><pre>${S(n.style)}</pre></div>
            <div class="copy-block"><div class="copy-head"><span class="eyebrow">Exclude Styles</span></div><pre>${S(n.exclude)}</pre></div>
            ${n.rationale?`<p class="muted small">${S(n.rationale)}</p>`:``}`,t.querySelector(`#modal-action-2`)?.removeAttribute(`disabled`)}catch(e){if(e.name===`AbortError`)return!0;i.innerHTML=`<div class="finding lv-error"><span class="lv">${o(`x`)}</span><span>${S(e.message)}</span><span></span></div>`}return!0}},{label:p(`Apply`,`تطبيق`),kind:`btn-primary`,onClick:()=>{if(n)t(n);else return!0}}],onMount:e=>e.querySelector(`#modal-action-2`)?.setAttribute(`disabled`,``)}).addEventListener(`close`,()=>r?.abort(),{once:!0})}export{R as render};