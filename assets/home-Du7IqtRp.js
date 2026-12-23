import{B as e,F as t,H as n,O as r,Ot as i,P as a,R as o,V as s,W as c,_ as l,d as u,et as d,g as f,gn as p,j as m,kt as h,l as g,m as _,n as v,p as y,q as b,st as x,u as S,ut as C}from"./index-CzBRNmJx.js";import{i as w,n as T,r as E,t as D}from"./library-Dcej4lHY.js";function O(O){let k=d(),A=g(),j=b(),M=r(),N=A.reduce((e,t)=>e+t.versions.length,0),P=t=>t.toLocaleTimeString(e(),{hour:`numeric`,minute:`2-digit`}),F=new Date().getHours(),I=F<12?c(`Good morning`,`صباح الخير`):F<18?c(`Good afternoon`,`مساء الخير`):c(`Good evening`,`مساء النور`),L=A[0],R=L?.language||`ar-eg`;O.innerHTML=`
  <section class="view home">
    <header class="hero">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="hero-copy">
        <p class="eyebrow">${I}${k.settings.handle?`, ${a(k.settings.handle)}`:``} · ${c(`Suno v6 production desk`,`مكتب إنتاج Suno v6`)} <span class="badge badge-amber" dir="ltr">v2.0 Calibrated</span></p>
        <h1>Suno Assistant Manager</h1>
        <p class="lede">${c(`Architect calibrated 350–650 char Style Boxes with 8 Quick Studio Cores, Guitars & Strings rigs, 3 instant studio proposals, S1–S10 Settings Matrix, and zero forbidden tokens.`,`هندس صناديق أسلوب معايرة (٣٥٠–٦٥٠ حرفاً) عبر ٨ أنوية استوديو سريعة، والجيتار والوتريات، و٣ مقترحات فورية، ومصفوفة إعدادات S1–S10، وخلو تام من المحظورات.`)}</p>
        <div class="row hero-actions">
          <button class="btn btn-primary" id="home-new-song" type="button">${t(`plus`)}${c(`New song`,`أغنية جديدة`)}</button>
          ${L?`<a class="btn" href="#/song/${a(L.id)}/style" id="home-open-architect">${t(`bolt`)}${c(`Studio Blueprint Architect`,`مهندس المخطط الاستوديوي`)}</a>`:`<button class="btn" id="home-open-architect" type="button">${t(`bolt`)}${c(`Studio Blueprint Architect`,`مهندس المخطط الاستوديوي`)}</button>`}
          <a class="btn btn-ghost" href="#/library" id="home-open-library">${t(`library`)}${c(`Browse 800 prompts`,`تصفح ٨٠٠ أمر`)}</a>
        </div>
      </div>
      <dl class="hero-stats">
        <div><dt>${c(`Songs`,`الأغاني`)}</dt><dd>${s(A.length)}</dd></div>
        <div><dt>${c(`Takes logged`,`نسخ مسجلة`)}</dt><dd>${s(N)}</dd></div>
        <div><dt>${c(`Credits left`,`أرصدة متبقية`)}</dt><dd>${s(j.creditsLeft)}</dd></div>
        <div><dt>${c(`Downloads left`,`تنزيلات متبقية`)}</dt><dd>${s(j.downloadsLeft)}</dd></div>
      </dl>
    </header>

    <section class="card home-cores-card" id="home-cores-card" aria-labelledby="cores-h">
      <div class="card-head">
        <div>
          <h2 id="cores-h">${t(`bolt`)}${c(`Quick Studio Cores · 1-Click Calibrated v6 Rigs`,`أنوية الاستوديو السريعة · قوالب v6 معايرة بضغطة واحدة`)}</h2>
          <p class="card-sub">${c(`Click any core to launch a calibrated song with 3 ready proposals, Guitar & Strings rig, Firewall excludes, and S1–S10 routing.`,`اضغط أي نواة لإنشاء أغنية معايرة مع ٣ مقترحات جاهزة، وإعداد الجيتار والوتريات، وجدار الاستبعادات، وتوجيه S1–S10.`)}</p>
        </div>
        <div class="seg seg-sm" id="home-core-lang" role="group" aria-label="${c(`Vocal dialect for quick core`,`لهجة الغناء للنواة السريعة`)}">
          ${v.map(e=>`<button type="button" data-clang="${e.id}" id="home-clang-${e.id}" class="${R===e.id?`on`:``}">${a(c(e.en.replace(` Arabic`,``),e.ar))}</button>`).join(``)}
        </div>
      </div>
      <div class="home-cores-grid" id="home-cores-grid">
        ${i.map(e=>{let t=C[e.mixProfile]?.short||`Profile A`,n=h.find(t=>t.id===e.scenario);return`
          <button type="button" class="pal-tile home-core-tile" data-launch-core="${e.id}" id="home-core-${e.id}">
            <span class="pal-tile-top">
              <strong dir="auto">${a(o(e.label))}</strong>
              <span class="bp-core-meta">
                <span class="badge" dir="ltr">${a(e.model)}</span>
                <span class="badge badge-amber" dir="ltr">${a(t)}</span>
              </span>
            </span>
            <small class="mono faint">${n?`<span dir="ltr">${a(n.code)}</span> · `:``}${c(`Excludes`,`استبعاد`)}: <span dir="ltr">${a(e.exclude)}</span></small>
          </button>`}).join(``)}
      </div>
    </section>

    <div class="home-grid">
      <section class="card" aria-labelledby="continue-h">
        <div class="card-head">
          <div><h2 id="continue-h">${t(`songs`)}${c(`Continue working`,`تابع العمل`)}</h2><p class="card-sub">${c(`Most recently touched songs and their next step.`,`آخر الأغاني التي عملت عليها وخطوتها التالية.`)}</p></div>
          <a class="btn btn-sm btn-ghost" href="#/songs" id="home-all-songs">${c(`All songs`,`كل الأغاني`)}${t(`arrow`,`flip-rtl`)}</a>
        </div>
        ${A.length?`<div class="song-rows">${A.slice(0,4).map(e=>{let r=l(e),i=x(e),o=h.find(t=>t.id===e.settings?.scenario);return`<a class="song-row" href="#/song/${a(e.id)}/style" id="home-song-${a(e.id)}">
            <div class="song-row-main">
              <strong dir="auto">${a(e.title||c(`Untitled`,`بلا عنوان`))}</strong>
              <span class="faint">${a(S(v,e.language))}${o?` · ${o.code}`:``} · ${c(`updated`,`آخر تعديل`)} ${n(e.updatedAt)}</span>
              <span class="next-step">${t(`arrow`,`flip-rtl`)}${a(y(e))}</span>
            </div>
            <div class="song-row-scores">${f(r.style,!0,c(`style`,`أسلوب`))}${e.instrumental?``:f(r.lyrics,!0,c(`lyrics`,`كلمات`))}</div>
            <div class="song-row-progress"><div class="progress"><i style="width:${i.pct}%"></i></div><small class="faint">${s(i.done)}/10</small></div>
          </a>`}).join(``)}</div>`:`<div class="empty">${t(`songs`)}<p>${c(`No songs yet. Pick a Quick Studio Core above or start from a library prompt.`,`لا أغاني بعد. اختر نواة استوديو سريعة بالأعلى أو ابدأ من المكتبة.`)}</p></div>`}
      </section>

      <aside class="stack">
        <section class="card window-card ${M.active?`is-live`:``}" aria-labelledby="window-h">
          <div class="card-head"><h2 id="window-h">${t(`clock`)}${c(`Render window`,`نافذة التوليد`)}</h2>${M.active?`<span class="badge badge-green">${c(`Open now`,`مفتوحة الآن`)}</span>`:`<span class="badge">${c(`Closed`,`مغلقة`)}</span>`}</div>
          <p class="window-time">${P(M.start)} – ${P(M.end)}</p>
          <p class="muted small">${c(`Lowest global load: 06:00–11:00 UTC (09:00–14:00 Kuwait). Schedule master renders here to reduce vocal drift, metallic phase above 10 kHz and 200–350 Hz mud.`,`أدنى حمل عالمي: 06:00–11:00 UTC (09:00–14:00 بتوقيت الكويت). جدول توليدات الماستر هنا لتقليل انجراف الصوت والرنين المعدني فوق 10 kHz ووحل 200–350 Hz.`)}</p>
        </section>
        <section class="card potd" aria-labelledby="potd-h">
          <div class="card-head"><h2 id="potd-h">${t(`star`)}${c(`Prompt of the day`,`أمر اليوم`)}</h2><span class="badge" id="potd-cat">…</span></div>
          <div id="potd-body"><div class="spinner"></div></div>
        </section>
      </aside>
    </div>

    <section class="card loop-card" aria-labelledby="loop-h">
      <div class="card-head"><div><h2 id="loop-h">${t(`layers`)}${c(`The closed loop · Calibrated v2.0`,`الحلقة المغلقة · معايرة v2.0`)}</h2><p class="card-sub">${c(`Ten steps from idea to master. Strict 5-rule Forbidden Style Box guardrails enforced.`,`عشر خطوات من الفكرة إلى الماستر مع تطبيق صارم لحواجز المحظورات الخمسة.`)}</p></div></div>
      <ol class="loop">${p.map((e,t)=>`<li><span class="loop-n">${s(t+1)}</span><div><strong>${a(o(e.title))}</strong><p>${a(o(e.body))}</p></div></li>`).join(``)}</ol>
    </section>
  </section>`,O.querySelector(`#home-new-song`).addEventListener(`click`,()=>_());let z=O.querySelector(`button#home-open-architect`);z&&z.addEventListener(`click`,()=>u(i[0].id,R)),O.querySelector(`#home-core-lang`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-clang]`);t&&(R=t.dataset.clang,O.querySelectorAll(`#home-core-lang button`).forEach(e=>e.classList.toggle(`on`,e===t)))}),O.querySelector(`#home-cores-grid`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-launch-core]`);t&&u(t.dataset.launchCore,R)});let B=!0;return T().then(e=>{if(!B)return;let n=E(e),r=e.catMap[n.cat],i=O.querySelector(`#potd-body`);i&&(O.querySelector(`#potd-cat`).textContent=r.name.split(`,`)[0],i.innerHTML=`
      <h3 class="potd-title">${a(n.title)}</h3>
      <p class="potd-text mono" dir="ltr">${a(n.text)}</p>
      <div class="row potd-actions">
        <button class="btn btn-sm" id="potd-copy" type="button">${t(`copy`)}${c(`Copy`,`نسخ`)}</button>
        <button class="btn btn-sm btn-primary" id="potd-use" type="button">${t(`plus`)}${c(`Start a song`,`ابدأ أغنية`)}</button>
        <span class="faint small mono">${s(n.chars)} ${c(`chars`,`حرف`)}</span>
      </div>`,i.querySelector(`#potd-copy`).addEventListener(`click`,()=>m(n.text,c(`Prompt`,`الأمر`))),i.querySelector(`#potd-use`).addEventListener(`click`,()=>_({title:n.title,style:n.text,exclude:r.exclude,sourcePromptId:n.id,route:w(n),...D(n)})))}).catch(e=>{if(!B)return;let t=O.querySelector(`#potd-body`);t&&(t.innerHTML=`<p class="small red">${a(c(`Could not load prompt library`,`تعذر تحميل مكتبة الأوامر`))}: ${a(e.message)}</p>`)}),()=>{B=!1}}export{O as render};