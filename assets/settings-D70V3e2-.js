import{A as e,F as t,L as n,N as r,P as i,Q as a,U as o,V as s,W as c,Z as l,at as u,et as d,lt as f,ot as p,tt as m,z as h}from"./index-CzBRNmJx.js";import{r as g}from"./ai-B_LQsMl7.js";var _=[{id:`gemini-4-hydrogen`,en:`Gemini 4 Hydrogen — balanced (default)`,ar:`Gemini 4 Hydrogen — متوازن (افتراضي)`},{id:`gemini-4-neon`,en:`Gemini 4 Neon — fastest`,ar:`Gemini 4 Neon — الأسرع`},{id:`gemini-4-argon`,en:`Gemini 4 Argon — deepest writing`,ar:`Gemini 4 Argon — أعمق كتابة`},{id:`gemini-3.5-flash-lite`,en:`Gemini 3.5 Flash-Lite — budget`,ar:`Gemini 3.5 Flash-Lite — اقتصادي`}];function v(v){let y=d().settings,b=d(),x=a(),S=b.songs.reduce((e,t)=>e+t.versions.length,0);v.innerHTML=`
  <section class="view settings-view">
    <header class="page-head">
      <div><p class="eyebrow">${c(`Preferences`,`التفضيلات`)}</p><h1>${c(`Settings`,`الإعدادات`)}</h1>
        <p class="lede">${c(`Everything lives in this browser. No account, no server — back it up whenever you like.`,`كل شيء محفوظ في هذا المتصفح. بلا حساب وبلا خادم — احفظ نسخة احتياطية متى شئت.`)}</p></div>
    </header>

    <div class="settings-grid">
      <section class="card" aria-labelledby="set-gen">
        <div class="card-head"><h2 id="set-gen">${t(`globe`)}${c(`General`,`عام`)}</h2></div>
        <div class="stack">
          <div class="field"><span class="label">${c(`Interface language`,`لغة الواجهة`)}</span>
            <div class="seg" id="set-lang"><button type="button" data-lang="en" id="set-lang-en" class="${h()===`en`?`on`:``}">English</button><button type="button" data-lang="ar" id="set-lang-ar" class="${h()===`ar`?`on`:``}">العربية</button></div></div>
          <div class="field"><label for="set-handle">${c(`Your name or Suno handle`,`اسمك أو حسابك على Suno`)}</label>
            <input class="input" id="set-handle" value="${i(y.handle)}" placeholder="@yourhandle" autocomplete="off" dir="auto" /></div>
        </div>
      </section>

      <section class="card" aria-labelledby="set-ai">
        <div class="card-head"><div><h2 id="set-ai">${t(`sparkle`)}${c(`AI copilot (optional)`,`المساعد الذكي (اختياري)`)}</h2><p class="card-sub">${c(`Drafts Style Boxes and Egyptian lyrics with Gemini. All rule checks work without it.`,`يكتب صناديق الأسلوب والكلمات المصرية عبر Gemini. كل فحوصات القواعد تعمل بدونه.`)}</p></div>
          <span class="badge ${x?`badge-green`:``}" id="set-ai-badge">${x?c(`Connected`,`متصل`):c(`Not set`,`غير مضبوط`)}</span></div>
        <form class="stack" id="set-ai-form" autocomplete="off">
          <div class="field"><label for="set-key">${c(`Gemini API key`,`مفتاح Gemini API`)}</label>
            <div class="key-row"><input class="input mono" id="set-key" type="password" value="${i(x)}" placeholder="AIza…" autocomplete="new-password" spellcheck="false" />
              <button class="icon-btn" id="set-key-show" type="button" title="${c(`Show / hide`,`إظهار / إخفاء`)}">${t(`key`)}</button></div>
            <label class="switch small"><input type="checkbox" id="set-key-remember" ${y.rememberKey?`checked`:``} /><span class="track"></span>${c(`Remember key on this device (otherwise cleared when tab closes)`,`تذكّر المفتاح على هذا الجهاز (وإلا يُمسح عند إغلاق التبويب)`)}</label>
            <p class="faint small">${c(`Kept separate from your song data, sent only to generativelanguage.googleapis.com, and never included in backups.`,`يُحفظ منفصلاً عن بيانات الأغاني، ويُرسل فقط إلى generativelanguage.googleapis.com، ولا يُضمَّن في النسخ الاحتياطية.`)} <a class="link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" id="set-key-get">${c(`Get a key`,`احصل على مفتاح`)}${t(`external`)}</a></p></div>
          <div class="field"><label for="set-model">${c(`Model`,`النموذج`)}</label>
            <select class="select" id="set-model">${_.map(e=>`<option value="${e.id}" ${y.aiModel===e.id?`selected`:``}>${c(e.en,e.ar)}</option>`).join(``)}</select></div>
          <div class="row"><button class="btn btn-sm" id="set-test" type="submit">${t(`check`)}${c(`Test connection`,`اختبر الاتصال`)}</button><span class="small" id="set-test-out"></span></div>
        </form>
      </section>

      <section class="card" aria-labelledby="set-data">
        <div class="card-head"><h2 id="set-data">${t(`shield`)}${c(`Your data`,`بياناتك`)}</h2></div>
        <dl class="tk-stats compact">
          <div><dt>${c(`Songs`,`الأغاني`)}</dt><dd>${s(b.songs.length)}</dd></div>
          <div><dt>${c(`Takes`,`النسخ`)}</dt><dd>${s(S)}</dd></div>
          <div><dt>${c(`Ledger`,`السجل`)}</dt><dd>${s(b.ledger.length)}</dd></div>
          <div><dt>${c(`Favorites`,`المفضلة`)}</dt><dd>${s(b.favorites.length)}</dd></div>
        </dl>
        <div class="row">
          <button class="btn btn-sm" id="set-export" type="button">${t(`download`)}${c(`Export backup`,`تصدير نسخة احتياطية`)}</button>
          <label class="btn btn-sm btn-ghost" for="set-import" id="set-import-label">${t(`upload`)}${c(`Import backup`,`استيراد نسخة احتياطية`)}</label>
          <input type="file" id="set-import" accept="application/json,.json" hidden />
        </div>
        <hr class="divider" />
        <div class="row-between danger-row"><div><strong>${c(`Reset everything`,`إعادة ضبط كل شيء`)}</strong><p class="faint small">${c(`Deletes all songs, takes and the ledger from this browser.`,`يحذف كل الأغاني والنسخ والسجل من هذا المتصفح.`)}</p></div>
          <button class="btn btn-sm btn-danger" id="set-reset" type="button">${t(`trash`)}${c(`Reset`,`إعادة ضبط`)}</button></div>
      </section>

      <section class="card about" aria-labelledby="set-about">
        <div class="card-head">
          <h2 id="set-about">${t(`info`)}${c(`About`,`حول التطبيق`)}</h2>
          <span class="badge badge-amber" dir="ltr">v2.0.0-suno-v6-calibrated</span>
        </div>
        <p class="muted">${c(`Suno Assistant Manager v2.0 combines the Studio Blueprint & Prompt Architect (8 Quick Studio Cores, Beginner/Expert/Pro tiers, 3-proposal compiler, S1–S10 Settings Matrix, Guitars & Strings rigs) with 800 strictly scrubbed producer prompts.`,`يجمع Suno Assistant Manager v2.0 بين مهندس المخطط الاستوديوي المعاير (٨ أنوية سريعة، ٣ مستويات تفصيل، مولّد ٣ مقترحات، مصفوفة S1–S10، الجيتار والوتريات) و٨٠٠ أمر إنتاجي مُنقّى بالكامل.`)}</p>
        <div class="row">
          <button class="btn btn-xs btn-ghost" id="set-reload-app" type="button">${t(`bolt`)}${c(`Reload latest web update`,`تحديث الصفحة لأحدث إصدار`)}</button>
        </div>
        <p class="faint small">${c(`Independent tool — not affiliated with Suno, Inc.`,`أداة مستقلة — غير تابعة لشركة Suno.`)}</p>
      </section>
    </div>
  </section>`;let C=e=>v.querySelector(e);C(`#set-reload-app`)?.addEventListener(`click`,()=>{let e=location.origin+location.pathname;location.replace(`${e}?v=${Date.now()}${location.hash||`#/`}`)});let w=e=>f(t=>{t.settings={...t.settings},e(t.settings)},`settings`);C(`#set-lang`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-lang]`);t&&t.dataset.lang!==h()&&(w(e=>{e.lang=t.dataset.lang}),o(t.dataset.lang))}),C(`#set-handle`).addEventListener(`input`,e=>w(t=>{t.handle=e.target.value.trim()}));let T=()=>{let e=C(`#set-key`).value.trim(),t=C(`#set-key-remember`).checked;p(e,t);let n=!!e;C(`#set-ai-badge`).className=`badge ${n?`badge-green`:``}`,C(`#set-ai-badge`).textContent=n?c(`Connected`,`متصل`):c(`Not set`,`غير مضبوط`),C(`#set-test-out`).textContent=``};C(`#set-key`).addEventListener(`input`,T),C(`#set-key-remember`).addEventListener(`change`,T),C(`#set-key-show`).addEventListener(`click`,()=>{let e=C(`#set-key`);e.type=e.type===`password`?`text`:`password`}),C(`#set-model`).addEventListener(`change`,e=>w(t=>{t.aiModel=e.target.value})),C(`#set-ai-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=C(`#set-test-out`);if(!a())t.className=`small red`,t.textContent=c(`Paste a key first.`,`الصق المفتاح أولاً.`);else{t.className=`small faint`,t.innerHTML=`<span class="spinner spinner-sm"></span>`;try{await g(),t.className=`small green`,t.textContent=c(`Connected — the copilot is ready.`,`متصل — المساعد جاهز.`)}catch(e){t.className=`small red`,t.textContent=e.message===`NO_KEY`?c(`Paste a key first.`,`الصق المفتاح أولاً.`):e.message}}}),C(`#set-export`).addEventListener(`click`,()=>{r(`suno-assistant-backup-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(l(),null,2),`application/json`),n(c(`Backup downloaded`,`تم تنزيل النسخة الاحتياطية`))}),C(`#set-import`).addEventListener(`change`,async t=>{let r=t.target.files[0];if(r)try{let t=JSON.parse(await r.text());if(!await e(c(`Replace current data?`,`استبدال البيانات الحالية؟`),c(`This backup has ${t.songs?.length??0} songs. Your current songs, takes and ledger will be replaced.`,`تحتوي النسخة على ${s(t.songs?.length??0)} أغنية. ستُستبدل أغانيك ونسخك وسجلك الحالي.`),c(`Import`,`استيراد`),!1))return;m(t),t.settings?.lang&&o(d().settings.lang),n(c(`Backup imported`,`تم استيراد النسخة الاحتياطية`))}catch(e){n(c(`Could not read that file`,`تعذرت قراءة الملف`)+` — ${e.message}`,`err`)}finally{t.target.value=``}}),C(`#set-reset`).addEventListener(`click`,async()=>{await e(c(`Reset everything?`,`إعادة ضبط كل شيء؟`),c(`All songs, takes, favorites and the ledger will be deleted. Export a backup first if you might need them.`,`ستُحذف كل الأغاني والنسخ والمفضلة والسجل. صدّر نسخة احتياطية أولاً إن كنت قد تحتاجها.`),c(`Reset`,`إعادة ضبط`))&&(u(),o(d().settings.lang),n(c(`Fresh start`,`بداية جديدة`)))})}export{v as render};