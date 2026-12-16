import{A as e,B as t,D as n,I as r,J as i,M as a,P as o,Q as s,R as c,V as l,Y as u,Z as d,j as f,nt as p,ot as m,rt as h}from"./index-WiVp3dQv.js";import{r as g}from"./ai-DzdraiAs.js";var _=[{id:`gemini-4-hydrogen`,en:`Gemini 4 Hydrogen — balanced (default)`,ar:`Gemini 4 Hydrogen — متوازن (افتراضي)`},{id:`gemini-4-neon`,en:`Gemini 4 Neon — fastest`,ar:`Gemini 4 Neon — الأسرع`},{id:`gemini-4-argon`,en:`Gemini 4 Argon — deepest writing`,ar:`Gemini 4 Argon — أعمق كتابة`},{id:`gemini-3.5-flash-lite`,en:`Gemini 3.5 Flash-Lite — budget`,ar:`Gemini 3.5 Flash-Lite — اقتصادي`}];function v(v){let y=d().settings,b=d(),x=u(),S=b.songs.reduce((e,t)=>e+t.versions.length,0);v.innerHTML=`
  <section class="view settings-view">
    <header class="page-head">
      <div><p class="eyebrow">${l(`Preferences`,`التفضيلات`)}</p><h1>${l(`Settings`,`الإعدادات`)}</h1>
        <p class="lede">${l(`Everything lives in this browser. No account, no server — back it up whenever you like.`,`كل شيء محفوظ في هذا المتصفح. بلا حساب وبلا خادم — احفظ نسخة احتياطية متى شئت.`)}</p></div>
    </header>

    <div class="settings-grid">
      <section class="card" aria-labelledby="set-gen">
        <div class="card-head"><h2 id="set-gen">${a(`globe`)}${l(`General`,`عام`)}</h2></div>
        <div class="stack">
          <div class="field"><span class="label">${l(`Interface language`,`لغة الواجهة`)}</span>
            <div class="seg" id="set-lang"><button type="button" data-lang="en" id="set-lang-en" class="${r()===`en`?`on`:``}">English</button><button type="button" data-lang="ar" id="set-lang-ar" class="${r()===`ar`?`on`:``}">العربية</button></div></div>
          <div class="field"><label for="set-handle">${l(`Your name or Suno handle`,`اسمك أو حسابك على Suno`)}</label>
            <input class="input" id="set-handle" value="${f(y.handle)}" placeholder="@yourhandle" autocomplete="off" dir="auto" /></div>
        </div>
      </section>

      <section class="card" aria-labelledby="set-ai">
        <div class="card-head"><div><h2 id="set-ai">${a(`sparkle`)}${l(`AI copilot (optional)`,`المساعد الذكي (اختياري)`)}</h2><p class="card-sub">${l(`Drafts Style Boxes and Egyptian lyrics with Gemini. All rule checks work without it.`,`يكتب صناديق الأسلوب والكلمات المصرية عبر Gemini. كل فحوصات القواعد تعمل بدونه.`)}</p></div>
          <span class="badge ${x?`badge-green`:``}" id="set-ai-badge">${x?l(`Connected`,`متصل`):l(`Not set`,`غير مضبوط`)}</span></div>
        <form class="stack" id="set-ai-form" autocomplete="off">
          <div class="field"><label for="set-key">${l(`Gemini API key`,`مفتاح Gemini API`)}</label>
            <div class="key-row"><input class="input mono" id="set-key" type="password" value="${f(x)}" placeholder="AIza…" autocomplete="new-password" spellcheck="false" />
              <button class="icon-btn" id="set-key-show" type="button" title="${l(`Show / hide`,`إظهار / إخفاء`)}">${a(`key`)}</button></div>
            <label class="switch small"><input type="checkbox" id="set-key-remember" ${y.rememberKey?`checked`:``} /><span class="track"></span>${l(`Remember key on this device (otherwise cleared when tab closes)`,`تذكّر المفتاح على هذا الجهاز (وإلا يُمسح عند إغلاق التبويب)`)}</label>
            <p class="faint small">${l(`Kept separate from your song data, sent only to generativelanguage.googleapis.com, and never included in backups.`,`يُحفظ منفصلاً عن بيانات الأغاني، ويُرسل فقط إلى generativelanguage.googleapis.com، ولا يُضمَّن في النسخ الاحتياطية.`)} <a class="link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" id="set-key-get">${l(`Get a key`,`احصل على مفتاح`)}${a(`external`)}</a></p></div>
          <div class="field"><label for="set-model">${l(`Model`,`النموذج`)}</label>
            <select class="select" id="set-model">${_.map(e=>`<option value="${e.id}" ${y.aiModel===e.id?`selected`:``}>${l(e.en,e.ar)}</option>`).join(``)}</select></div>
          <div class="row"><button class="btn btn-sm" id="set-test" type="submit">${a(`check`)}${l(`Test connection`,`اختبر الاتصال`)}</button><span class="small" id="set-test-out"></span></div>
        </form>
      </section>

      <section class="card" aria-labelledby="set-data">
        <div class="card-head"><h2 id="set-data">${a(`shield`)}${l(`Your data`,`بياناتك`)}</h2></div>
        <dl class="tk-stats compact">
          <div><dt>${l(`Songs`,`الأغاني`)}</dt><dd>${c(b.songs.length)}</dd></div>
          <div><dt>${l(`Takes`,`النسخ`)}</dt><dd>${c(S)}</dd></div>
          <div><dt>${l(`Ledger`,`السجل`)}</dt><dd>${c(b.ledger.length)}</dd></div>
          <div><dt>${l(`Favorites`,`المفضلة`)}</dt><dd>${c(b.favorites.length)}</dd></div>
        </dl>
        <div class="row">
          <button class="btn btn-sm" id="set-export" type="button">${a(`download`)}${l(`Export backup`,`تصدير نسخة احتياطية`)}</button>
          <label class="btn btn-sm btn-ghost" for="set-import" id="set-import-label">${a(`upload`)}${l(`Import backup`,`استيراد نسخة احتياطية`)}</label>
          <input type="file" id="set-import" accept="application/json,.json" hidden />
        </div>
        <hr class="divider" />
        <div class="row-between danger-row"><div><strong>${l(`Reset everything`,`إعادة ضبط كل شيء`)}</strong><p class="faint small">${l(`Deletes all songs, takes and the ledger from this browser.`,`يحذف كل الأغاني والنسخ والسجل من هذا المتصفح.`)}</p></div>
          <button class="btn btn-sm btn-danger" id="set-reset" type="button">${a(`trash`)}${l(`Reset`,`إعادة ضبط`)}</button></div>
      </section>

      <section class="card about" aria-labelledby="set-about">
        <div class="card-head"><h2 id="set-about">${a(`info`)}${l(`About`,`حول التطبيق`)}</h2></div>
        <p class="muted">${l(`Suno Assistant Manager turns the “Suno AI Song Creation Algorithm” guide and your two 400-prompt volumes into a working production desk: Style Box linting, compound-tag lyric checks, the settings advisor, a take log and a credit ledger.`,`يحوّل Suno Assistant Manager دليل «خوارزمية إنشاء الأغاني في Suno» ومجلدي الـ٤٠٠ أمر إلى مكتب إنتاج عملي: فحص صندوق الأسلوب، وفحص الكلمات بالوسوم المركبة، ومستشار الإعدادات، وسجل النسخ والأرصدة.`)}</p>
        <p class="faint small">${l(`Independent tool — not affiliated with Suno, Inc.`,`أداة مستقلة — غير تابعة لشركة Suno.`)}</p>
      </section>
    </div>
  </section>`;let C=e=>v.querySelector(e),w=e=>m(t=>{t.settings={...t.settings},e(t.settings)},`settings`);C(`#set-lang`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-lang]`);n&&n.dataset.lang!==r()&&(w(e=>{e.lang=n.dataset.lang}),t(n.dataset.lang))}),C(`#set-handle`).addEventListener(`input`,e=>w(t=>{t.handle=e.target.value.trim()}));let T=()=>{let e=C(`#set-key`).value.trim(),t=C(`#set-key-remember`).checked;h(e,t);let n=!!e;C(`#set-ai-badge`).className=`badge ${n?`badge-green`:``}`,C(`#set-ai-badge`).textContent=n?l(`Connected`,`متصل`):l(`Not set`,`غير مضبوط`),C(`#set-test-out`).textContent=``};C(`#set-key`).addEventListener(`input`,T),C(`#set-key-remember`).addEventListener(`change`,T),C(`#set-key-show`).addEventListener(`click`,()=>{let e=C(`#set-key`);e.type=e.type===`password`?`text`:`password`}),C(`#set-model`).addEventListener(`change`,e=>w(t=>{t.aiModel=e.target.value})),C(`#set-ai-form`).addEventListener(`submit`,async e=>{e.preventDefault();let t=C(`#set-test-out`);if(!u())t.className=`small red`,t.textContent=l(`Paste a key first.`,`الصق المفتاح أولاً.`);else{t.className=`small faint`,t.innerHTML=`<span class="spinner spinner-sm"></span>`;try{await g(),t.className=`small green`,t.textContent=l(`Connected — the copilot is ready.`,`متصل — المساعد جاهز.`)}catch(e){t.className=`small red`,t.textContent=e.message===`NO_KEY`?l(`Paste a key first.`,`الصق المفتاح أولاً.`):e.message}}}),C(`#set-export`).addEventListener(`click`,()=>{e(`suno-assistant-backup-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(i(),null,2),`application/json`),o(l(`Backup downloaded`,`تم تنزيل النسخة الاحتياطية`))}),C(`#set-import`).addEventListener(`change`,async e=>{let r=e.target.files[0];if(r)try{let e=JSON.parse(await r.text());if(!await n(l(`Replace current data?`,`استبدال البيانات الحالية؟`),l(`This backup has ${e.songs?.length??0} songs. Your current songs, takes and ledger will be replaced.`,`تحتوي النسخة على ${c(e.songs?.length??0)} أغنية. ستُستبدل أغانيك ونسخك وسجلك الحالي.`),l(`Import`,`استيراد`),!1))return;s(e),e.settings?.lang&&t(d().settings.lang),o(l(`Backup imported`,`تم استيراد النسخة الاحتياطية`))}catch(e){o(l(`Could not read that file`,`تعذرت قراءة الملف`)+` — ${e.message}`,`err`)}finally{e.target.value=``}}),C(`#set-reset`).addEventListener(`click`,async()=>{await n(l(`Reset everything?`,`إعادة ضبط كل شيء؟`),l(`All songs, takes, favorites and the ledger will be deleted. Export a backup first if you might need them.`,`ستُحذف كل الأغاني والنسخ والمفضلة والسجل. صدّر نسخة احتياطية أولاً إن كنت قد تحتاجها.`),l(`Reset`,`إعادة ضبط`))&&(p(),t(d().settings.lang),o(l(`Fresh start`,`بداية جديدة`)))})}export{v as render};