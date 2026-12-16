import{$ as e,F as t,Ft as n,M as r,R as i,V as a,a as o,g as s,h as c,i as l,it as u,j as d,m as f,n as p,o as m,r as h,s as g}from"./index-WiVp3dQv.js";function _(_,v,y){let b=()=>{let o=s(v),x=m(o.st.findings),S=m(o.ly.findings),C=g(v,o),w=u(v);_.innerHTML=`
    <div class="overview-grid">
      <div class="stack">
        <section class="card" aria-labelledby="ov-health">
          <div class="card-head"><h2 id="ov-health">${r(`shield`)}${a(`Pre-flight health`,`الفحص قبل التوليد`)}</h2></div>
          <div class="health">
            <a class="health-item" href="#/song/${d(v.id)}/style" id="ov-go-style">
              ${c(o.style,!1,a(`style`,`أسلوب`))}
              <div><strong>${a(`Style Box`,`صندوق الأسلوب`)}</strong>
                <p class="faint small">${v.style?`${i(v.style.length)} ${a(`chars`,`حرف`)} · ${i(x.error||0)} ${a(`errors`,`أخطاء`)} · ${i(x.warn||0)} ${a(`warnings`,`تحذيرات`)}`:a(`Not written yet`,`لم يُكتب بعد`)}</p></div>
            </a>
            ${v.instrumental?``:`<a class="health-item" href="#/song/${d(v.id)}/lyrics" id="ov-go-lyrics">
              ${c(o.lyrics,!1,a(`lyrics`,`كلمات`))}
              <div><strong>${a(`Lyrics`,`الكلمات`)}</strong>
                <p class="faint small">${v.lyrics?`${i(o.ly.metrics.words)} ${a(`words`,`كلمة`)} · ${i(S.error||0)} ${a(`errors`,`أخطاء`)} · ${i(S.warn||0)} ${a(`warnings`,`تحذيرات`)}`:a(`Not written yet`,`لم تُكتب بعد`)}</p></div>
            </a>`}
          </div>
          <div class="ov-findings">
            ${f([...o.st.findings,...v.instrumental?[]:o.ly.findings,...o.setFindings.filter(e=>e.level===`error`)].filter(e=>e.level===`error`||e.level===`warn`),{showPass:!1,limit:5})}
          </div>
        </section>

        <section class="card" aria-labelledby="ov-profile">
          <div class="card-head"><h2 id="ov-profile">${r(`edit`)}${a(`Song profile`,`ملف الأغنية`)}</h2><span class="card-sub">${a(`Drives every rule check`,`يحدد كل فحوصات القواعد`)}</span></div>
          <div class="stack">
            <div class="grid-2">
              <div class="field"><label for="ov-lang">${a(`Vocal language`,`لغة الغناء`)}</label>
                <select class="select" id="ov-lang">${p.map(e=>`<option value="${e.id}" ${v.language===e.id?`selected`:``}>${a(e.en,e.ar)}</option>`).join(``)}</select></div>
              <div class="field"><label for="ov-mode">${a(`Lyric profile`,`نمط الكلمات`)}</label>
                <select class="select" id="ov-mode">${h.map(e=>`<option value="${e.id}" ${v.mode===e.id?`selected`:``}>${a(e.en,e.ar)}</option>`).join(``)}</select></div>
            </div>
            <div class="field"><span class="label">${a(`Cultural route`,`المسار الثقافي`)}</span>
              <div class="route-picker" role="radiogroup">${l.map(e=>`<label class="route-opt"><input type="radio" name="ov-route" value="${e.id}" ${v.route===e.id?`checked`:``} id="ov-route-${e.id}" /><span><b>${a(e.en,e.ar)}</b><small>${d(t(e.desc))}</small></span></label>`).join(``)}</div></div>
            <div class="toggle-grid">
              ${[[`voiceAttached`,`Saved Voice attached`,`بصمة Voice مرفقة`],[`duet`,`Duet`,`ثنائي`],[`instrumental`,`Instrumental`,`موسيقى فقط`],[`karaoke`,`Minus-one (-1) bed`,`مسار مرافقة (-1)`]].map(([e,t,n])=>`<label class="switch"><input type="checkbox" data-flag="${e}" id="ov-flag-${e}" ${v[e]?`checked`:``} /><span class="track"></span>${a(t,n)}</label>`).join(``)}
            </div>
            <div class="field"><label for="ov-notes">${a(`Notes`,`ملاحظات`)}</label>
              <textarea class="textarea" id="ov-notes" rows="3" dir="auto" placeholder="${a(`Story, references, what the song must feel like…`,`القصة والمراجع وما يجب أن تشعر به الأغنية…`)}">${d(v.notes||``)}</textarea></div>
          </div>
        </section>
      </div>

      <section class="card pipeline-card" aria-labelledby="ov-pipe">
        <div class="card-head"><div><h2 id="ov-pipe">${r(`layers`)}${a(`Pipeline`,`خط الإنتاج`)}</h2><p class="card-sub">${a(`Tick steps as you go. “Detected” means the app sees it done.`,`علّم الخطوات أثناء العمل. «مكتشف» تعني أن التطبيق يراها منجزة.`)}</p></div>
          <span class="badge badge-amber">${i(w.done)}/${i(w.total)}</span></div>
        <ol class="pipeline">
          ${n.map((e,n)=>`<li class="${v.pipeline[e.id]?`done`:``}">
            <label class="pipe-check"><input type="checkbox" data-step="${e.id}" id="ov-step-${e.id}" ${v.pipeline[e.id]?`checked`:``} /><span class="pipe-box">${r(`check`)}</span></label>
            <div><div class="row"><strong><span class="faint">${i(n+1)}.</span> ${d(t(e.title))}</strong>${C[e.id]&&!v.pipeline[e.id]?`<span class="badge badge-green">${a(`Detected`,`مكتشف`)}</span>`:``}</div>
            <p class="faint small">${d(t(e.body))}</p></div>
          </li>`).join(``)}
        </ol>
      </section>
    </div>`,_.querySelector(`#ov-lang`).addEventListener(`change`,t=>{e(v.id,{language:t.target.value}),y.refreshBadges()}),_.querySelector(`#ov-mode`).addEventListener(`change`,t=>{e(v.id,{mode:t.target.value}),b()}),_.querySelectorAll(`input[name="ov-route"]`).forEach(t=>t.addEventListener(`change`,t=>{e(v.id,{route:t.target.value}),b(),y.refreshBadges()})),_.querySelectorAll(`[data-flag]`).forEach(t=>t.addEventListener(`change`,t=>{let n=t.target.dataset.flag,r={[n]:t.target.checked};n===`karaoke`&&t.target.checked&&(r.instrumental=!0),e(v.id,r),b(),y.refreshBadges()})),_.querySelector(`#ov-notes`).addEventListener(`input`,t=>e(v.id,{notes:t.target.value})),_.querySelectorAll(`[data-step]`).forEach(t=>t.addEventListener(`change`,t=>{e(v.id,e=>{e.pipeline={...e.pipeline,[t.target.dataset.step]:t.target.checked}}),t.target.closest(`li`).classList.toggle(`done`,t.target.checked);let n=u(v);_.querySelector(`.pipeline-card .badge-amber`).textContent=`${i(n.done)}/${i(n.total)}`}))};o(_,v,()=>{b(),y.refreshBadges()}),b()}export{_ as render};