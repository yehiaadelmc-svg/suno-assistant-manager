import{$ as e,C as t,E as n,F as r,L as i,M as a,Ot as o,P as s,Pt as c,R as l,S as u,T as d,Ut as f,V as p,j as m,m as h,w as g}from"./index-WiVp3dQv.js";var _=e=>e?Math.round((e[0]+e[1])/2):null,v=e=>e?`${l(e[0])}–${l(e[1])}%`:`—`;function y(y,b){let x=()=>b.settings;y.innerHTML=`
  <div class="settings-layout">
    <section class="card advisor-card" aria-labelledby="adv-h">
      <div class="card-head"><div><h2 id="adv-h">${a(`compass`)}${p(`What are you making?`,`ماذا تصنع؟`)}</h2><p class="card-sub">${p(`The advisor maps your goal to the guide’s model, gate and slider rules.`,`يحوّل المستشار هدفك إلى قواعد النموذج والبوابات والمؤشرات من الدليل.`)}</p></div></div>
      <div class="goal-grid" role="radiogroup" aria-label="${p(`Production goal`,`هدف الإنتاج`)}">
        ${t.map(e=>`<label class="goal-opt"><input type="radio" name="adv-goal" value="${e.id}" id="adv-goal-${e.id}" ${x().goal===e.id?`checked`:``} /><span><b>${m(r(e.label))}</b><small>${m(r(e.desc))}</small></span></label>`).join(``)}
      </div>
      <div class="field"><span class="label">${p(`Sound family`,`عائلة الصوت`)}</span>
        <div class="seg seg-wrap" id="adv-family">${u.map(e=>`<button type="button" data-fam="${e.id}" id="adv-fam-${e.id}" class="${x().family===e.id?`on`:``}" title="${m(r(e.hint))}">${m(r(e.label))}</button>`).join(``)}</div>
        <p class="faint small" id="adv-fam-hint"></p>
      </div>
      <div class="grid-2">
        <div class="field"><label for="adv-min">${p(`Target length`,`المدة المستهدفة`)} <output id="adv-min-out" class="mono"></output></label>
          <input type="range" id="adv-min" min="1.5" max="6" step="0.25" value="${x().minutes}" /></div>
        <div class="field adv-div"><span class="label">${p(`Interpretation`,`التفسير`)}</span>
          <label class="switch"><input type="checkbox" id="adv-divergent" ${x().divergent?`checked`:``} /><span class="track"></span>${p(`Deliberately divergent reading`,`قراءة متعمدة مغايرة`)}</label></div>
      </div>
    </section>

    <section class="card rec-card" aria-labelledby="rec-h" aria-live="polite">
      <div class="card-head"><div><h2 id="rec-h">${a(`sparkle`)}${p(`Recommended setup`,`الإعداد المقترح`)}</h2><p class="card-sub" id="rec-sub"></p></div>
        <button class="btn btn-sm btn-primary" id="rec-apply" type="button">${a(`check`)}${p(`Apply to song`,`طبّق على الأغنية`)}</button></div>
      <div id="rec-body"></div>
    </section>

    <section class="card manual-card" aria-labelledby="man-h">
      <div class="card-head"><div><h2 id="man-h">${a(`sliders`)}${p(`Your Suno settings`,`إعدادات Suno الخاصة بك`)}</h2><p class="card-sub">${p(`Exactly what you will set in Custom Mode — saved with the song and snapshotted on every logged take.`,`ما ستضبطه حرفياً في Custom Mode — يُحفظ مع الأغنية ويُلتقط مع كل نسخة مسجلة.`)}</p></div></div>
      <div class="manual-grid">
        <div class="field"><label for="man-model">${p(`Model`,`النموذج`)}</label>
          <select class="select" id="man-model">${Object.values(c).map(e=>`<option value="${e.id}" ${x().model===e.id?`selected`:``}>${m(e.name)} — ${m(r(e.role))}</option>`).join(``)}</select>
          <p class="faint small" id="man-model-note"></p></div>
        <div class="field"><span class="label">Variety</span>
          <div class="seg" id="man-variety">${f.map(e=>`<button type="button" data-var="${e.v}" id="man-var-${e.v}" class="${Number(x().variety)===e.v?`on`:``}">${p(e.en,e.ar)}</button>`).join(``)}</div></div>
        <div class="field"><span class="label">Max Mode</span>
          <label class="switch switch-field"><input type="checkbox" id="man-max" ${x().maxMode?`checked`:``} /><span class="track"></span>${p(`On`,`مفعّل`)}</label>
          <p class="faint small" id="man-max-cost"></p></div>
        <div class="field"><label for="man-dur">${p(`Custom Duration`,`المدة المخصصة`)}</label>
          <input class="input mono" id="man-dur" value="${m(x().duration||``)}" placeholder="4:15" inputmode="numeric" autocomplete="off" />
          <p class="faint small">${p(`m:ss · leave empty for Auto`,`د:ث · اتركه فارغاً للوضع التلقائي`)}</p></div>
      </div>
      <div class="slider-stack">
        ${[[`styleInf`,`Style Influence`,`تأثير الأسلوب`],[`weirdness`,`Weirdness`,`الغرابة Weirdness`],[`audioInf`,`Audio Influence`,`تأثير الصوت Audio`]].map(([e,t,n])=>`
        <div class="slider-row" data-k="${e}">
          <div class="row-between"><label for="man-${e}">${p(t,n)}</label>
            <div class="row">${e===`audioInf`?`<label class="switch small"><input type="checkbox" id="man-audio-on" ${x().audioInf==null?``:`checked`} /><span class="track"></span>${p(`Uses audio`,`يستخدم صوتاً`)}</label>`:``}<output class="mono" id="man-${e}-out"></output></div></div>
          <div class="slider-track-wrap"><span class="rec-band" id="band-${e}"></span><input type="range" min="0" max="100" step="1" id="man-${e}" value="${x()[e]??50}" /></div>
        </div>`).join(``)}
      </div>
      <div id="man-warn" class="stack-sm"></div>
    </section>
  </div>`;let S=e=>y.querySelector(e),C=t=>e(b.id,e=>{e.settings={...e.settings},t(e.settings)}),w=null,T=()=>{w=g({goal:x().goal,family:x().family,minutes:Number(x().minutes),divergent:x().divergent});let e=u.find(e=>e.id===x().family);S(`#adv-fam-hint`).textContent=e?r(e.hint):``,S(`#adv-min-out`).textContent=`${Math.floor(x().minutes)}:${String(Math.round(x().minutes%1*60)).padStart(2,`0`)}`;let o=(x().minutes-1.5)/4.5*100;S(`#adv-min`).style.setProperty(`--p`,`${o}%`);let s=n(),c=t.find(e=>e.id===x().goal);S(`#rec-sub`).textContent=`${r(c?.label)} · ${r(e?.label)}`,S(`#rec-body`).innerHTML=`
      <dl class="rec-grid">
        <div><dt>${p(`Model`,`النموذج`)}</dt><dd>${m(w.model)}</dd></div>
        <div><dt>Variety</dt><dd class="${w.variety.startsWith(`Off`)?``:`yellow`}">${m(w.variety)}</dd></div>
        <div><dt>Max Mode</dt><dd class="${w.maxMode?`green`:``}">${w.maxMode?p(`On`,`مفعّل`):p(`Off`,`مغلق`)}</dd></div>
        <div><dt>${p(`Style`,`الأسلوب`)}</dt><dd>${v(w.style)}</dd></div>
        <div><dt>Weirdness</dt><dd>${v(w.weird)}</dd></div>
        <div><dt>Audio</dt><dd>${v(w.audio)}</dd></div>
        <div><dt>${p(`Duration`,`المدة`)}</dt><dd>${w.duration?m(w.duration):p(`Auto`,`تلقائي`)}</dd></div>
        <div><dt>${p(`Instrumental`,`موسيقى فقط`)}</dt><dd>${w.instrumental?p(`On`,`مفعّل`):p(`Off`,`مغلق`)}</dd></div>
      </dl>
      <div class="rec-cost"><span class="cost-num">${l(w.cost)}</span><span><b>${p(`credits per attempt`,`رصيد لكل محاولة`)}</b><small class="faint">${m(r(w.costNote))}</small></span></div>
      ${w.steps.length?`<ol class="relay">${w.steps.map(e=>`<li><strong>${m(r(e.title))}</strong><div class="chips">${e.settings.map(e=>`<span class="chip chip-static mono">${m(e)}</span>`).join(``)}</div></li>`).join(``)}</ol>`:``}
      ${w.warnings.length?`<div class="findings">${w.warnings.map(e=>`<div class="finding lv-warn"><span class="lv">${a(`alert`)}</span><span>${m(r(e))}</span><span></span></div>`).join(``)}</div>`:``}
      ${w.notes.length?`<ul class="rec-notes">${w.notes.map(e=>`<li>${m(r(e))}</li>`).join(``)}</ul>`:``}
      ${x().goal===`final`||x().goal===`relay`?`<p class="faint small rec-window">${a(`clock`)}${s.active?p(`Low-load window is open right now — good time for the master render.`,`نافذة الحمل المنخفض مفتوحة الآن — وقت مناسب لتوليد الماستر.`):(()=>{let e=s.start.toLocaleString(i(),{weekday:`short`,hour:`numeric`,minute:`2-digit`});return p(`Next low-load window opens ${e}.`,`تفتح نافذة الحمل المنخفض التالية ${e}.`)})()}</p>`:``}`,E()},E=()=>{let e={styleInf:w?.style,weirdness:w?.weird,audioInf:w?.audio};Object.entries(e).forEach(([e,t])=>{let n=S(`#band-${e}`);t?(n.style.display=``,n.style.insetInlineStart=`${t[0]}%`,n.style.width=`${t[1]-t[0]}%`):n.style.display=`none`})},D=()=>{let e=x();[`styleInf`,`weirdness`,`audioInf`].forEach(t=>{let n=S(`#man-${t}`),r=t===`audioInf`&&e.audioInf==null;n.disabled=r;let i=r?0:Number(e[t]??50);n.value=i,n.style.setProperty(`--p`,`${i}%`),S(`#man-${t}-out`).textContent=r?`—`:`${l(i)}%`,n.closest(`.slider-row`).classList.toggle(`is-off`,r)});let t=c[e.model];S(`#man-model-note`).textContent=t?`${r(t.best)} ${r(t.watch)}`:``,S(`#man-max-cost`).textContent=`${l(e.maxMode?o.pressMax:o.press)} ${p(`credits / press`,`رصيد / ضغطة`)}`;let n=d(b,w);S(`#man-warn`).innerHTML=n.length?h(n,{showPass:!1}):`<div class="finding lv-pass"><span class="lv">${a(`check`)}</span><span>${p(`Settings are consistent with the algorithm.`,`الإعدادات متسقة مع الخوارزمية.`)}</span><span></span></div>`};y.querySelectorAll(`input[name="adv-goal"]`).forEach(e=>e.addEventListener(`change`,e=>{C(t=>{t.goal=e.target.value}),T(),D()})),S(`#adv-family`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-fam]`);t&&(C(e=>{e.family=t.dataset.fam}),y.querySelectorAll(`#adv-family button`).forEach(e=>e.classList.toggle(`on`,e===t)),T(),D())}),S(`#adv-min`).addEventListener(`input`,e=>{C(t=>{t.minutes=Number(e.target.value)}),T()}),S(`#adv-divergent`).addEventListener(`change`,e=>{C(t=>{t.divergent=e.target.checked}),T()}),S(`#rec-apply`).addEventListener(`click`,()=>{let t=w.model.includes(`→`)?`v6-wild`:w.model,n=w.variety.startsWith(`Off`)?0:3;C(e=>{e.model=t,e.variety=n,e.maxMode=w.maxMode,e.styleInf=_(w.style),e.weirdness=_(w.weird),e.audioInf=_(w.audio),e.duration=w.duration||``}),w.instrumental&&!b.instrumental&&e(b.id,{instrumental:!0}),S(`#man-model`).value=t,S(`#man-max`).checked=w.maxMode,S(`#man-dur`).value=x().duration,S(`#man-audio-on`).checked=x().audioInf!=null,y.querySelectorAll(`#man-variety button`).forEach(e=>e.classList.toggle(`on`,Number(e.dataset.var)===n)),D(),S(`.manual-card`).classList.remove(`flash`),S(`.manual-card`).offsetWidth,S(`.manual-card`).classList.add(`flash`),s(p(`Recommended settings applied`,`تم تطبيق الإعدادات المقترحة`))}),S(`#man-model`).addEventListener(`change`,e=>{C(t=>{t.model=e.target.value}),D()}),S(`#man-variety`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-var]`);t&&(C(e=>{e.variety=Number(t.dataset.var)}),y.querySelectorAll(`#man-variety button`).forEach(e=>e.classList.toggle(`on`,e===t)),D())}),S(`#man-max`).addEventListener(`change`,e=>{C(t=>{t.maxMode=e.target.checked}),D()}),S(`#man-dur`).addEventListener(`input`,e=>{C(t=>{t.duration=e.target.value.trim()}),D()}),[`styleInf`,`weirdness`,`audioInf`].forEach(e=>S(`#man-${e}`).addEventListener(`input`,t=>{let n=Number(t.target.value);t.target.style.setProperty(`--p`,`${n}%`),S(`#man-${e}-out`).textContent=`${l(n)}%`,C(t=>{t[e]=n}),clearTimeout(t.target._w),t.target._w=setTimeout(D,200)})),S(`#man-audio-on`).addEventListener(`change`,e=>{C(t=>{t.audioInf=e.target.checked?_(w?.audio)??60:null}),D()}),T(),D()}export{y as render};