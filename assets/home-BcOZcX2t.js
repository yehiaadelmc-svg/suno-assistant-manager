import{E as e,F as t,Ft as n,L as r,M as i,O as a,R as o,V as s,W as c,Z as l,f as u,g as d,h as f,it as p,j as m,l as h,n as g,p as _,u as v,z as y}from"./index-WiVp3dQv.js";import{i as b,n as x,r as S,t as C}from"./library-CCteQvDF.js";function w(w){let T=l(),E=h(),D=c(),O=e(),k=E.reduce((e,t)=>e+t.versions.length,0),A=e=>e.toLocaleTimeString(r(),{hour:`numeric`,minute:`2-digit`}),j=new Date().getHours();w.innerHTML=`
  <section class="view home">
    <header class="hero">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="hero-copy">
        <p class="eyebrow">${j<12?s(`Good morning`,`صباح الخير`):j<18?s(`Good afternoon`,`مساء الخير`):s(`Good evening`,`مساء النور`)}${T.settings.handle?`, ${m(T.settings.handle)}`:``} · ${s(`Suno v6 production desk`,`مكتب إنتاج Suno v6`)}</p>
        <h1>Suno Assistant Manager</h1>
        <p class="lede">${s(`Engineer the Style Box, lint lyrics and meta-tags, route v6 / v6-wild settings, log every take and protect your credits — one closed loop from idea to master.`,`هندس صندوق الأسلوب، وافحص الكلمات ووسوم الميتا، ووجّه إعدادات v6 وv6-wild، وسجّل كل نسخة واحمِ أرصدتك — حلقة مغلقة واحدة من الفكرة إلى الماستر.`)}</p>
        <div class="row hero-actions">
          <button class="btn btn-primary" id="home-new-song" type="button">${i(`plus`)}${s(`New song`,`أغنية جديدة`)}</button>
          <a class="btn btn-ghost" href="#/library" id="home-open-library">${i(`library`)}${s(`Browse 800 prompts`,`تصفح ٨٠٠ أمر`)}</a>
        </div>
      </div>
      <dl class="hero-stats">
        <div><dt>${s(`Songs`,`الأغاني`)}</dt><dd>${o(E.length)}</dd></div>
        <div><dt>${s(`Takes logged`,`نسخ مسجلة`)}</dt><dd>${o(k)}</dd></div>
        <div><dt>${s(`Credits left`,`أرصدة متبقية`)}</dt><dd>${o(D.creditsLeft)}</dd></div>
        <div><dt>${s(`Downloads left`,`تنزيلات متبقية`)}</dt><dd>${o(D.downloadsLeft)}</dd></div>
      </dl>
    </header>

    <div class="home-grid">
      <section class="card" aria-labelledby="continue-h">
        <div class="card-head">
          <div><h2 id="continue-h">${i(`songs`)}${s(`Continue working`,`تابع العمل`)}</h2><p class="card-sub">${s(`Most recently touched songs and their next step.`,`آخر الأغاني التي عملت عليها وخطوتها التالية.`)}</p></div>
          <a class="btn btn-sm btn-ghost" href="#/songs" id="home-all-songs">${s(`All songs`,`كل الأغاني`)}${i(`arrow`,`flip-rtl`)}</a>
        </div>
        ${E.length?`<div class="song-rows">${E.slice(0,4).map(e=>{let t=d(e),n=p(e);return`<a class="song-row" href="#/song/${m(e.id)}" id="home-song-${m(e.id)}">
            <div class="song-row-main">
              <strong dir="auto">${m(e.title||s(`Untitled`,`بلا عنوان`))}</strong>
              <span class="faint">${m(v(g,e.language))} · ${s(`updated`,`آخر تعديل`)} ${y(e.updatedAt)}</span>
              <span class="next-step">${i(`arrow`,`flip-rtl`)}${m(u(e))}</span>
            </div>
            <div class="song-row-scores">${f(t.style,!0,s(`style`,`أسلوب`))}${e.instrumental?``:f(t.lyrics,!0,s(`lyrics`,`كلمات`))}</div>
            <div class="song-row-progress"><div class="progress"><i style="width:${n.pct}%"></i></div><small class="faint">${o(n.done)}/10</small></div>
          </a>`}).join(``)}</div>`:`<div class="empty">${i(`songs`)}<p>${s(`No songs yet. Start one from scratch or from a library prompt.`,`لا أغاني بعد. ابدأ من الصفر أو من أمر في المكتبة.`)}</p></div>`}
      </section>

      <aside class="stack">
        <section class="card window-card ${O.active?`is-live`:``}" aria-labelledby="window-h">
          <div class="card-head"><h2 id="window-h">${i(`clock`)}${s(`Render window`,`نافذة التوليد`)}</h2>${O.active?`<span class="badge badge-green">${s(`Open now`,`مفتوحة الآن`)}</span>`:`<span class="badge">${s(`Closed`,`مغلقة`)}</span>`}</div>
          <p class="window-time">${A(O.start)} – ${A(O.end)}</p>
          <p class="muted small">${s(`Lowest global load: 06:00–11:00 UTC (09:00–14:00 Kuwait). Schedule master renders here to reduce vocal drift, metallic phase above 10 kHz and 200–350 Hz mud.`,`أدنى حمل عالمي: 06:00–11:00 UTC (09:00–14:00 بتوقيت الكويت). جدول توليدات الماستر هنا لتقليل انجراف الصوت والرنين المعدني فوق 10 kHz ووحل 200–350 Hz.`)}</p>
        </section>
        <section class="card potd" aria-labelledby="potd-h">
          <div class="card-head"><h2 id="potd-h">${i(`star`)}${s(`Prompt of the day`,`أمر اليوم`)}</h2><span class="badge" id="potd-cat">…</span></div>
          <div id="potd-body"><div class="spinner"></div></div>
        </section>
      </aside>
    </div>

    <section class="card loop-card" aria-labelledby="loop-h">
      <div class="card-head"><div><h2 id="loop-h">${i(`layers`)}${s(`The closed loop`,`الحلقة المغلقة`)}</h2><p class="card-sub">${s(`Ten steps from idea to master. Each song tracks its own progress through them.`,`عشر خطوات من الفكرة إلى الماستر. كل أغنية تتبع تقدمها عبرها.`)}</p></div></div>
      <ol class="loop">${n.map((e,n)=>`<li><span class="loop-n">${o(n+1)}</span><div><strong>${m(t(e.title))}</strong><p>${m(t(e.body))}</p></div></li>`).join(``)}</ol>
    </section>
  </section>`,w.querySelector(`#home-new-song`).addEventListener(`click`,()=>_());let M=!0;return x().then(e=>{if(!M)return;let t=S(e),n=e.catMap[t.cat],r=w.querySelector(`#potd-body`);r&&(w.querySelector(`#potd-cat`).textContent=n.name.split(`,`)[0],r.innerHTML=`
      <h3 class="potd-title">${m(t.title)}</h3>
      <p class="potd-text mono" dir="ltr">${m(t.text)}</p>
      <div class="row potd-actions">
        <button class="btn btn-sm" id="potd-copy" type="button">${i(`copy`)}${s(`Copy`,`نسخ`)}</button>
        <button class="btn btn-sm btn-primary" id="potd-use" type="button">${i(`plus`)}${s(`Start a song`,`ابدأ أغنية`)}</button>
        <span class="faint small mono">${o(t.chars)} ${s(`chars`,`حرف`)}</span>
      </div>`,r.querySelector(`#potd-copy`).addEventListener(`click`,()=>a(t.text,s(`Prompt`,`الأمر`))),r.querySelector(`#potd-use`).addEventListener(`click`,()=>_({title:t.title,style:t.text,exclude:n.exclude,sourcePromptId:t.id,route:b(t),...C(t)})))}).catch(e=>{if(!M)return;let t=w.querySelector(`#potd-body`);t&&(t.innerHTML=`<p class="small red">${m(s(`Could not load prompt library`,`تعذر تحميل مكتبة الأوامر`))}: ${m(e.message)}</p>`)}),()=>{M=!1}}export{w as render};