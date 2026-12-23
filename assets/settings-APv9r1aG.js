import{B as e,D as t,E as n,F as r,L as i,O as a,P as o,R as s,T as c,V as l,W as u,cn as d,h as f,hn as p,k as m,kt as h,ln as g,nt as _,on as v,w as y,wn as b}from"./index-CzBRNmJx.js";var x=e=>e?Math.round((e[0]+e[1])/2):null,S=e=>e?`${l(e[0])}–${l(e[1])}%`:`—`;function C(C,w){let T=()=>w.settings;C.innerHTML=`
  <div class="settings-layout">
    <section class="card matrix-card" id="matrix-card" aria-labelledby="mat-h">
      <div class="card-head">
        <div>
          <h2 id="mat-h">${r(`bolt`)}${u(`Calibrated Suno v6 Settings Matrix (S1–S10)`,`مصفوفة إعدادات Suno v6 المعايرة (S1–S10)`)}</h2>
          <p class="card-sub">${u(`Click any scenario to dial its exact calibrated model, Variety Off (0) lock, and slider bands.`,`اضغط أي سيناريو لضبط النموذج وبوابة Variety = Off (0) ونطاقات المؤشرات المعايرة فوراً.`)}</p>
        </div>
        <span class="badge badge-amber">${u(`Variety locked: Off (0)`,`Variety مقفول: Off (0)`)}</span>
      </div>
      <div class="matrix-grid" id="matrix-grid">
        ${h.map(e=>`
          <button type="button" class="pal-tile matrix-tile ${T().scenario===e.id?`on`:``}" data-scenario="${e.id}" id="sc-tile-${e.id}">
            <span class="pal-tile-top">
              <strong dir="auto"><span class="mono amber-txt">${o(e.code)}</span> · ${o(s(e.label))}</strong>
              <span class="badge">${o(e.model)}</span>
            </span>
            <span class="matrix-specs mono">
              <span>Style ${S(e.styleBand)}</span>
              <span>Weird ${S(e.weirdBand)}</span>
              ${e.audioBand?`<span>Audio ${S(e.audioBand)}</span>`:``}
            </span>
            <small dir="auto">${o(s(e.rule))}</small>
          </button>`).join(``)}
      </div>
    </section>

    <section class="card advisor-card" aria-labelledby="adv-h">
      <div class="card-head"><div><h2 id="adv-h">${r(`compass`)}${u(`What are you making?`,`ماذا تصنع؟`)}</h2><p class="card-sub">${u(`The advisor maps your goal to the guide’s model, gate and slider rules.`,`يحوّل المستشار هدفك إلى قواعد النموذج والبوابات والمؤشرات من الدليل.`)}</p></div></div>
      <div class="goal-grid" role="radiogroup" aria-label="${u(`Production goal`,`هدف الإنتاج`)}">
        ${c.map(e=>`<label class="goal-opt"><input type="radio" name="adv-goal" value="${e.id}" id="adv-goal-${e.id}" ${T().goal===e.id?`checked`:``} /><span><b>${o(s(e.label))}</b><small>${o(s(e.desc))}</small></span></label>`).join(``)}
      </div>
      <div class="field"><span class="label">${u(`Sound family`,`عائلة الصوت`)}</span>
        <div class="seg seg-wrap" id="adv-family">${y.map(e=>`<button type="button" data-fam="${e.id}" id="adv-fam-${e.id}" class="${T().family===e.id?`on`:``}" title="${o(s(e.hint))}">${o(s(e.label))}</button>`).join(``)}</div>
        <p class="faint small" id="adv-fam-hint"></p>
      </div>
      <div class="grid-2">
        <div class="field"><label for="adv-min">${u(`Target length`,`المدة المستهدفة`)} <output id="adv-min-out" class="mono"></output></label>
          <input type="range" id="adv-min" min="1.5" max="6" step="0.25" value="${T().minutes}" /></div>
        <div class="field adv-div"><span class="label">${u(`Interpretation`,`التفسير`)}</span>
          <label class="switch"><input type="checkbox" id="adv-divergent" ${T().divergent?`checked`:``} /><span class="track"></span>${u(`Deliberately divergent reading`,`قراءة متعمدة مغايرة`)}</label></div>
      </div>
    </section>

    <section class="card rec-card" aria-labelledby="rec-h" aria-live="polite">
      <div class="card-head"><div><h2 id="rec-h">${r(`sparkle`)}${u(`Recommended setup`,`الإعداد المقترح`)}</h2><p class="card-sub" id="rec-sub"></p></div>
        <button class="btn btn-sm btn-primary" id="rec-apply" type="button">${r(`check`)}${u(`Apply to song`,`طبّق على الأغنية`)}</button></div>
      <div id="rec-body"></div>
    </section>

    <section class="card manual-card" aria-labelledby="man-h">
      <div class="card-head"><div><h2 id="man-h">${r(`sliders`)}${u(`Your Suno settings`,`إعدادات Suno الخاصة بك`)}</h2><p class="card-sub">${u(`Exactly what you will set in Custom Mode — saved with the song and snapshotted on every logged take.`,`ما ستضبطه حرفياً في Custom Mode — يُحفظ مع الأغنية ويُلتقط مع كل نسخة مسجلة.`)}</p></div></div>
      <div class="manual-grid">
        <div class="field"><label for="man-model">${u(`Model`,`النموذج`)}</label>
          <select class="select" id="man-model">${Object.values(p).map(e=>`<option value="${e.id}" ${T().model===e.id?`selected`:``}>${o(e.name)} — ${o(s(e.role))}</option>`).join(``)}</select>
          <p class="faint small" id="man-model-note"></p></div>
        <div class="field"><span class="label">Variety</span>
          <div class="seg" id="man-variety">${b.map(e=>`<button type="button" data-var="${e.v}" id="man-var-${e.v}" class="${Number(T().variety)===e.v?`on`:``}">${u(e.en,e.ar)}</button>`).join(``)}</div></div>
        <div class="field"><span class="label">Max Mode</span>
          <label class="switch switch-field"><input type="checkbox" id="man-max" ${T().maxMode?`checked`:``} /><span class="track"></span>${u(`On`,`مفعّل`)}</label>
          <p class="faint small" id="man-max-cost"></p></div>
        <div class="field"><label for="man-dur">${u(`Custom Duration (+15s buffer)`,`المدة المخصصة (+١٥ ثانية)`)}</label>
          <input class="input mono" id="man-dur" value="${o(T().duration||``)}" placeholder="3:45" inputmode="numeric" autocomplete="off" />
          <p class="faint small">${u(`m:ss · leave empty for Auto`,`د:ث · اتركه فارغاً للوضع التلقائي`)}</p></div>
      </div>
      <div class="slider-stack">
        ${[[`styleInf`,`Style Influence`,`تأثير الأسلوب`],[`weirdness`,`Weirdness`,`الغرابة Weirdness`],[`audioInf`,`Audio Influence`,`تأثير الصوت Audio`]].map(([e,t,n])=>`
        <div class="slider-row" data-k="${e}">
          <div class="row-between"><label for="man-${e}">${u(t,n)}</label>
            <div class="row">${e===`audioInf`?`<label class="switch small"><input type="checkbox" id="man-audio-on" ${T().audioInf==null?``:`checked`} /><span class="track"></span>${u(`Uses audio`,`يستخدم صوتاً`)}</label>`:``}<output class="mono" id="man-${e}-out"></output></div></div>
          <div class="slider-track-wrap"><span class="rec-band" id="band-${e}"></span><input type="range" min="0" max="100" step="1" id="man-${e}" value="${T()[e]??50}" /></div>
        </div>`).join(``)}
      </div>
      <div id="man-warn" class="stack-sm"></div>
    </section>
  </div>`;let E=e=>C.querySelector(e),D=e=>_(w.id,t=>{t.settings={...t.settings},e(t.settings)}),O=null,k=()=>{O=n({goal:T().goal,family:T().family,minutes:Number(T().minutes),divergent:T().divergent});let t=y.find(e=>e.id===T().family);E(`#adv-fam-hint`).textContent=t?s(t.hint):``,E(`#adv-min-out`).textContent=`${Math.floor(T().minutes)}:${String(Math.round(T().minutes%1*60)).padStart(2,`0`)}`;let i=(T().minutes-1.5)/4.5*100;E(`#adv-min`).style.setProperty(`--p`,`${i}%`);let d=a(),f=c.find(e=>e.id===T().goal);E(`#rec-sub`).textContent=`${s(f?.label)} · ${s(t?.label)}`,E(`#rec-body`).innerHTML=`
      <dl class="rec-grid">
        <div><dt>${u(`Model`,`النموذج`)}</dt><dd>${o(O.model)}</dd></div>
        <div><dt>Variety</dt><dd class="${O.variety.startsWith(`Off`)?``:`yellow`}">${o(O.variety)}</dd></div>
        <div><dt>Max Mode</dt><dd class="${O.maxMode?`green`:``}">${O.maxMode?u(`On`,`مفعّل`):u(`Off`,`مغلق`)}</dd></div>
        <div><dt>${u(`Style`,`الأسلوب`)}</dt><dd>${S(O.style)}</dd></div>
        <div><dt>Weirdness</dt><dd>${S(O.weird)}</dd></div>
        <div><dt>Audio</dt><dd>${S(O.audio)}</dd></div>
        <div><dt>${u(`Duration`,`المدة`)}</dt><dd>${O.duration?o(O.duration):u(`Auto`,`تلقائي`)}</dd></div>
        <div><dt>${u(`Instrumental`,`موسيقى فقط`)}</dt><dd>${O.instrumental?u(`On`,`مفعّل`):u(`Off`,`مغلق`)}</dd></div>
      </dl>
      <div class="rec-cost"><span class="cost-num">${l(O.cost)}</span><span><b>${u(`credits per attempt`,`رصيد لكل محاولة`)}</b><small class="faint">${o(s(O.costNote))}</small></span></div>
      ${O.steps.length?`<ol class="relay">${O.steps.map(e=>`<li><strong>${o(s(e.title))}</strong><div class="chips">${e.settings.map(e=>`<span class="chip chip-static mono">${o(e)}</span>`).join(``)}</div></li>`).join(``)}</ol>`:``}
      ${O.warnings.length?`<div class="findings">${O.warnings.map(e=>`<div class="finding lv-warn"><span class="lv">${r(`alert`)}</span><span>${o(s(e))}</span><span></span></div>`).join(``)}</div>`:``}
      ${O.notes.length?`<ul class="rec-notes">${O.notes.map(e=>`<li>${o(s(e))}</li>`).join(``)}</ul>`:``}
      ${T().goal===`final`||T().goal===`relay`?`<p class="faint small rec-window">${r(`clock`)}${d.active?u(`Low-load window is open right now — good time for the master render.`,`نافذة الحمل المنخفض مفتوحة الآن — وقت مناسب لتوليد الماستر.`):(()=>{let t=d.start.toLocaleString(e(),{weekday:`short`,hour:`numeric`,minute:`2-digit`});return u(`Next low-load window opens ${t}.`,`تفتح نافذة الحمل المنخفض التالية ${t}.`)})()}</p>`:``}`,A()},A=()=>{let e=h.find(e=>e.id===T().scenario),t={styleInf:e?.styleBand||O?.style,weirdness:e?.weirdBand||O?.weird,audioInf:e?.audioBand||O?.audio};Object.entries(t).forEach(([e,t])=>{let n=E(`#band-${e}`);t?(n.style.display=``,n.style.insetInlineStart=`${t[0]}%`,n.style.width=`${t[1]-t[0]}%`):n.style.display=`none`})},j=()=>{let e=T();E(`#man-model`).value=e.model,E(`#man-max`).checked=!!e.maxMode,E(`#man-dur`).value=e.duration||``,E(`#man-audio-on`).checked=e.audioInf!=null,C.querySelectorAll(`#man-variety button`).forEach(t=>t.classList.toggle(`on`,Number(t.dataset.var)===Number(e.variety))),C.querySelectorAll(`input[name="adv-goal"]`).forEach(t=>{t.checked=t.value===e.goal}),C.querySelectorAll(`#matrix-grid [data-scenario]`).forEach(t=>t.classList.toggle(`on`,t.dataset.scenario===e.scenario))},M=()=>{let e=T();[`styleInf`,`weirdness`,`audioInf`].forEach(t=>{let n=E(`#man-${t}`),r=t===`audioInf`&&e.audioInf==null;n.disabled=r;let i=r?0:Number(e[t]??50);n.value=i,n.style.setProperty(`--p`,`${i}%`),E(`#man-${t}-out`).textContent=r?`—`:`${l(i)}%`,n.closest(`.slider-row`).classList.toggle(`is-off`,r)});let n=p[e.model];E(`#man-model-note`).textContent=n?`${s(n.best)} ${s(n.watch)}`:``,E(`#man-max-cost`).textContent=`${l(e.maxMode?g.pressMax:g.press)} ${u(`credits / press`,`رصيد / ضغطة`)}`;let i=t(w,O);E(`#man-warn`).innerHTML=i.length?f(i,{showPass:!1}):`<div class="finding lv-pass"><span class="lv">${r(`check`)}</span><span>${u(`Settings are consistent with the calibrated v6 matrix.`,`الإعدادات متسقة مع مصفوفة v6 المعايرة.`)}</span><span></span></div>`};E(`#matrix-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-scenario]`);if(!t)return;let n={settings:{...T()},exclude:w.exclude,instrumental:w.instrumental,karaoke:w.karaoke},r=h.find(e=>e.id===t.dataset.scenario);if(!r)return;let a=m(r.id,Number(T().minutes||3.5)),o=a.excludeLock?v(w.exclude,d(a.excludeLock)):w.exclude;_(w.id,{settings:{...T(),...a},exclude:o,...r.id===`S9_MINUS_ONE`?{instrumental:!0,karaoke:!0}:{}}),j(),k(),M(),E(`.manual-card`).classList.remove(`flash`),E(`.manual-card`).offsetWidth,E(`.manual-card`).classList.add(`flash`),i(u(`Dialed ${r.code} · ${s(r.label)}`,`تم ضبط ${r.code} · ${s(r.label)}`),`ok`,{label:u(`Undo`,`تراجع`),onClick:()=>{_(w.id,n),j(),k(),M()}})}),C.querySelectorAll(`input[name="adv-goal"]`).forEach(e=>e.addEventListener(`change`,e=>{D(t=>{t.goal=e.target.value}),k(),M()})),E(`#adv-family`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-fam]`);t&&(D(e=>{e.family=t.dataset.fam}),C.querySelectorAll(`#adv-family button`).forEach(e=>e.classList.toggle(`on`,e===t)),k(),M())}),E(`#adv-min`).addEventListener(`input`,e=>{D(t=>{t.minutes=Number(e.target.value)}),k()}),E(`#adv-divergent`).addEventListener(`change`,e=>{D(t=>{t.divergent=e.target.checked}),k()}),E(`#rec-apply`).addEventListener(`click`,()=>{let e=O.model.includes(`→`)?`v6-wild`:O.model,t=O.variety.startsWith(`Off`)?0:3;D(n=>{n.model=e,n.variety=t,n.maxMode=O.maxMode,n.styleInf=x(O.style),n.weirdness=x(O.weird),n.audioInf=x(O.audio),n.duration=O.duration||``}),O.instrumental&&!w.instrumental&&_(w.id,{instrumental:!0}),j(),M(),E(`.manual-card`).classList.remove(`flash`),E(`.manual-card`).offsetWidth,E(`.manual-card`).classList.add(`flash`),i(u(`Recommended settings applied`,`تم تطبيق الإعدادات المقترحة`))}),E(`#man-model`).addEventListener(`change`,e=>{D(t=>{t.model=e.target.value}),M()}),E(`#man-variety`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-var]`);t&&(D(e=>{e.variety=Number(t.dataset.var)}),C.querySelectorAll(`#man-variety button`).forEach(e=>e.classList.toggle(`on`,e===t)),M())}),E(`#man-max`).addEventListener(`change`,e=>{D(t=>{t.maxMode=e.target.checked}),M()}),E(`#man-dur`).addEventListener(`input`,e=>{D(t=>{t.duration=e.target.value.trim()}),M()}),[`styleInf`,`weirdness`,`audioInf`].forEach(e=>E(`#man-${e}`).addEventListener(`input`,t=>{let n=Number(t.target.value);t.target.style.setProperty(`--p`,`${n}%`),E(`#man-${e}-out`).textContent=`${l(n)}%`,D(t=>{t[e]=n}),clearTimeout(t.target._w),t.target._w=setTimeout(M,200)})),E(`#man-audio-on`).addEventListener(`change`,e=>{D(t=>{t.audioInf=e.target.checked?x(O?.audio)??60:null}),M()}),k(),M()}export{C as render};