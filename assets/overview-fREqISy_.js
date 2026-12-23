import{F as e,P as t,R as n,V as r,Vt as i,W as a,_ as o,a as s,g as c,gn as l,h as u,i as d,kt as f,n as p,nt as m,o as h,r as g,s as _,st as v,ut as y}from"./index-CzBRNmJx.js";function b(b,x,S){let C=()=>{let s=o(x),w=h(s.st.findings),T=h(s.ly.findings),E=_(x,s),D=v(x),O=f.find(e=>e.id===x.settings?.scenario)||f[0],k=y[i(x.blueprint,x.palette)]||y.profile_a_warm_acoustic;b.innerHTML=`
    <div class="overview-grid">
      <div class="stack">
        <section class="card" aria-labelledby="ov-health">
          <div class="card-head">
            <h2 id="ov-health">${e(`shield`)}${a(`Pre-flight health · v2.0 Calibrated`,`الفحص قبل التوليد · معاير v2.0`)}</h2>
            <div class="row">
              <a class="badge badge-amber" href="#/song/${t(x.id)}/settings" id="ov-go-matrix" dir="ltr">${t(O.code)} · ${t(x.settings?.model||`v6`)}</a>
              <a class="badge" href="#/song/${t(x.id)}/style" id="ov-go-prof" dir="ltr">${t(k.short)}</a>
            </div>
          </div>
          <div class="health">
            <a class="health-item" href="#/song/${t(x.id)}/style" id="ov-go-style">
              ${c(s.style,!1,a(`style`,`أسلوب`))}
              <div><strong>${a(`Blueprint & Style Box`,`المخطط وصندوق الأسلوب`)}</strong>
                <p class="faint small">${x.style?`${r(x.style.length)} ${a(`chars`,`حرف`)} · ${r(w.error||0)} ${a(`errors`,`أخطاء`)} · ${s.st.metrics.forbiddenCount===0?a(`Rules: Clean`,`المحظورات: سليم`):`${r(s.st.metrics.forbiddenCount)} ${a(`forbidden`,`محظور`)}`}`:a(`Open Blueprint Architect`,`افتح مهندس المخطط`)}</p></div>
            </a>
            ${x.instrumental?``:`<a class="health-item" href="#/song/${t(x.id)}/lyrics" id="ov-go-lyrics">
              ${c(s.lyrics,!1,a(`lyrics`,`كلمات`))}
              <div><strong>${a(`Lyrics & Meta-Tags`,`الكلمات والوسوم`)}</strong>
                <p class="faint small">${x.lyrics?`${r(s.ly.metrics.words)} ${a(`words`,`كلمة`)} · ${r(T.error||0)} ${a(`errors`,`أخطاء`)} · ${r(T.warn||0)} ${a(`warnings`,`تحذيرات`)}`:a(`Not written yet`,`لم تُكتب بعد`)}</p></div>
            </a>`}
          </div>
          <div class="ov-findings">
            ${u([...s.st.findings,...x.instrumental?[]:s.ly.findings,...s.setFindings.filter(e=>e.level===`error`)].filter(e=>e.level===`error`||e.level===`warn`),{showPass:!1,limit:5})}
          </div>
        </section>

        <section class="card" aria-labelledby="ov-profile">
          <div class="card-head"><h2 id="ov-profile">${e(`edit`)}${a(`Song profile`,`ملف الأغنية`)}</h2><span class="card-sub">${a(`Drives every rule check`,`يحدد كل فحوصات القواعد`)}</span></div>
          <div class="stack">
            <div class="grid-2">
              <div class="field"><label for="ov-lang">${a(`Vocal language`,`لغة الغناء`)}</label>
                <select class="select" id="ov-lang">${p.map(e=>`<option value="${e.id}" ${x.language===e.id?`selected`:``}>${a(e.en,e.ar)}</option>`).join(``)}</select></div>
              <div class="field"><label for="ov-mode">${a(`Lyric profile`,`نمط الكلمات`)}</label>
                <select class="select" id="ov-mode">${g.map(e=>`<option value="${e.id}" ${x.mode===e.id?`selected`:``}>${a(e.en,e.ar)}</option>`).join(``)}</select></div>
            </div>
            <div class="field"><span class="label">${a(`Cultural route`,`المسار الثقافي`)}</span>
              <div class="route-picker" role="radiogroup">${d.map(e=>`<label class="route-opt"><input type="radio" name="ov-route" value="${e.id}" ${x.route===e.id?`checked`:``} id="ov-route-${e.id}" /><span><b>${a(e.en,e.ar)}</b><small>${t(n(e.desc))}</small></span></label>`).join(``)}</div></div>
            <div class="toggle-grid">
              ${[[`voiceAttached`,`Saved Voice attached`,`بصمة Voice مرفقة`],[`duet`,`Duet`,`ثنائي`],[`instrumental`,`Instrumental`,`موسيقى فقط`],[`karaoke`,`Minus-one (-1) bed`,`مسار مرافقة (-1)`]].map(([e,t,n])=>`<label class="switch"><input type="checkbox" data-flag="${e}" id="ov-flag-${e}" ${x[e]?`checked`:``} /><span class="track"></span>${a(t,n)}</label>`).join(``)}
            </div>
            <div class="field"><label for="ov-notes">${a(`Notes`,`ملاحظات`)}</label>
              <textarea class="textarea" id="ov-notes" rows="3" dir="auto" placeholder="${a(`Story, references, what the song must feel like…`,`القصة والمراجع وما يجب أن تشعر به الأغنية…`)}">${t(x.notes||``)}</textarea></div>
          </div>
        </section>
      </div>

      <section class="card pipeline-card" aria-labelledby="ov-pipe">
        <div class="card-head"><div><h2 id="ov-pipe">${e(`layers`)}${a(`Pipeline`,`خط الإنتاج`)}</h2><p class="card-sub">${a(`Tick steps as you go. “Detected” means the app sees it done.`,`علّم الخطوات أثناء العمل. «مكتشف» تعني أن التطبيق يراها منجزة.`)}</p></div>
          <span class="badge badge-amber">${r(D.done)}/${r(D.total)}</span></div>
        <ol class="pipeline">
          ${l.map((i,o)=>`<li class="${x.pipeline[i.id]?`done`:``}">
            <label class="pipe-check"><input type="checkbox" data-step="${i.id}" id="ov-step-${i.id}" ${x.pipeline[i.id]?`checked`:``} /><span class="pipe-box">${e(`check`)}</span></label>
            <div><div class="row"><strong><span class="faint">${r(o+1)}.</span> ${t(n(i.title))}</strong>${E[i.id]&&!x.pipeline[i.id]?`<span class="badge badge-green">${a(`Detected`,`مكتشف`)}</span>`:``}</div>
            <p class="faint small">${t(n(i.body))}</p></div>
          </li>`).join(``)}
        </ol>
      </section>
    </div>`,b.querySelector(`#ov-lang`).addEventListener(`change`,e=>{m(x.id,{language:e.target.value}),S.refreshBadges()}),b.querySelector(`#ov-mode`).addEventListener(`change`,e=>{m(x.id,{mode:e.target.value}),C()}),b.querySelectorAll(`input[name="ov-route"]`).forEach(e=>e.addEventListener(`change`,e=>{m(x.id,{route:e.target.value}),C(),S.refreshBadges()})),b.querySelectorAll(`[data-flag]`).forEach(e=>e.addEventListener(`change`,e=>{let t=e.target.dataset.flag,n={[t]:e.target.checked};t===`karaoke`&&e.target.checked&&(n.instrumental=!0),m(x.id,n),C(),S.refreshBadges()})),b.querySelector(`#ov-notes`).addEventListener(`input`,e=>m(x.id,{notes:e.target.value})),b.querySelectorAll(`[data-step]`).forEach(e=>e.addEventListener(`change`,e=>{m(x.id,t=>{t.pipeline={...t.pipeline,[e.target.dataset.step]:e.target.checked}}),e.target.closest(`li`).classList.toggle(`done`,e.target.checked);let t=v(x);b.querySelector(`.pipeline-card .badge-amber`).textContent=`${r(t.done)}/${r(t.total)}`}))};s(b,x,()=>{C(),S.refreshBadges()}),C()}export{b as render};