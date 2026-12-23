import{$t as e,At as t,Bt as n,Ct as r,Dt as i,Et as a,F as o,Ft as s,Gt as c,Ht as l,I as u,It as d,Jt as f,Kt as p,L as m,Lt as h,M as g,Mt as _,Nt as v,Ot as y,P as b,Pt as x,Qt as ee,R as S,Rt as C,St as w,Tt as T,Ut as E,V as D,Vt as O,W as k,Wt as A,Xt as j,Yt as M,Zt as N,_t as P,an as F,bt as I,c as L,cn as R,dn as z,dt as B,en as V,fn as H,ft as U,g as te,gt as W,h as ne,ht as G,in as re,j as ie,jt as K,mt as ae,nt as q,on as oe,pt as se,rn as ce,tn as le,un as ue,ut as J,v as de,vn as fe,vt as pe,wt as Y,xt as X,yt as me,zt as he}from"./index-CzBRNmJx.js";import{i as Z,n as ge}from"./library-Dcej4lHY.js";import{n as _e,t as Q}from"./ai-B_LQsMl7.js";var ve=e=>String(e||``).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`x`;function ye(e=[],t,n=99){let r=[...e],i=r.indexOf(t);return i>=0?(r.splice(i,1),{list:r,capped:!1}):r.length>=n?{list:r,capped:!0}:(r.push(t),{list:r,capped:!1})}function be(e=`expert`){let t=[{id:`core`,icon:`bolt`,en:`Core`,ar:`الأساس`},{id:`genre`,icon:`compass`,en:`Blueprints`,ar:`القوالب`},{id:`guitar`,icon:`guitar`,en:`Guitars`,ar:`الجيتار`},{id:`strings`,icon:`strings`,en:`Strings`,ar:`الوتريات`}];return(e===`expert`||e===`pro`)&&t.push({id:`sound`,icon:`sliders`,en:`Sound & Mix`,ar:`الصوت والمزج`},{id:`vocals`,icon:`mic`,en:`Vocals`,ar:`الغناء`}),e===`pro`&&t.push({id:`groove`,icon:`wave`,en:`Groove & Bass`,ar:`الإيقاع والباص`},{id:`harmony`,icon:`layers`,en:`Harmony & Space`,ar:`الهارموني والفضاء`}),t}function $(e,t=[],n,r,i=null){return e.map((e,a)=>{let o=typeof e==`string`?e:e.value,s=typeof e==`string`?e:S(e.label),c=t.includes(o),l=i&&i.has(o.toLowerCase());return`<button type="button" class="pal-pill ${c?`on`:``} ${l?`is-banned`:``}" data-${n}="${b(o)}" id="${r}-${a}-${ve(o).slice(0,18)}" ${l?`disabled title="${k(`Blocked in -1 Minus-One mode to protect 1–3 kHz vocal pocket`,`محظور في وضع المرافقة -1 لحماية جيب الغناء`)}"`:``}>${b(s)}</button>`}).join(``)}function xe({lane:n,song:l,bp:u,pal:m,genreGroup:g,syncRig:y,moodFilter:N,instFilter:F}){let L=A.find(e=>e.id===m.genre),R=L?L.route:l.route,z=ee(m),V=e(m,R,l.karaoke),H=!!(l.karaoke||u.goal===`Pure -1 Backing Track (Minus-One)`),te=l.settings?.scenario===`S2_COVER_FIDELITY`;if(n===`core`){let e=_[u.genre]||[],n=P[u.energy]||P[5],r=N?T.filter(e=>e.toLowerCase().includes(N.toLowerCase())):T.slice(0,26);return`
      <div class="bp-grid-3">
        <div class="field">
          <label for="bp-genre">${k(`Genre (49 calibrated)`,`النوع الموسيقي (٤٩ نوعاً)`)}</label>
          <select class="select" id="bp-genre">
            ${x.map(e=>`<option value="${b(e)}" ${u.genre===e?`selected`:``}>${b(e)}</option>`).join(``)}
          </select>
        </div>
        <div class="field">
          <label for="bp-subgenre">${k(`Subgenre / studio anchor`,`النوع الفرعي / مشهد الاستوديو`)}</label>
          ${e.length?`<select class="select" id="bp-subgenre">
                <option value="">${k(`General / custom subgenre`,`عام / نوع فرعي مخصص`)}</option>
                ${e.map(e=>`<option value="${b(e)}" ${u.subgenre===e?`selected`:``}>${b(e)}</option>`).join(``)}
              </select>`:`<input class="input" id="bp-subgenre" dir="ltr" value="${b(u.subgenre||``)}" placeholder="e.g. Acoustic Studio Ballad" />`}
        </div>
        <div class="field">
          <label for="bp-goal">${k(`Goal / Use Case`,`الهدف / الاستخدام`)}</label>
          <select class="select" id="bp-goal">
            ${me.map(e=>`<option value="${b(e.value)}" ${u.goal===e.value?`selected`:``}>${b(S(e.label))}</option>`).join(``)}
          </select>
        </div>
      </div>

      <div class="pal-section">
        <span class="eyebrow">${k(`Perceived Pulse (Zero Numeric BPM)`,`النبض المحسوس (بديل معاير خالٍ من أرقام BPM)`)}</span>
        <div class="pal-pills">
          ${a.map(e=>{let t=te&&e.syncopatedBlocked;return`<button type="button" class="pal-pill ${u.pulse===e.id?`on`:``}" data-bp-pulse="${e.id}" id="bp-pulse-${e.id}" ${t?`disabled title="${k(`Blocked in S2 Demo Cover Fidelity to prevent tempo drag`,`محجوب في وضع حفظ اللحن S2 لمنع تباطؤ السرعة`)}"`:``}>${b(S(e.label))}</button>`}).join(``)}
        </div>
      </div>

      <div class="bp-grid-2">
        <div class="field">
          <label for="bp-energy">
            <span>${k(`Stepped Energy & Dynamic Arc (1–10)`,`قوس الطاقة والديناميكا المتدرج (١–١٠)`)}</span>
            <output class="badge badge-amber mono" id="bp-energy-num">${D(u.energy)} / ${D(10)}</output>
          </label>
          <input type="range" min="1" max="10" step="1" id="bp-energy" value="${u.energy}" style="--p:${(u.energy-1)/9*100}%" />
          <small class="faint mono" id="bp-energy-prose" dir="auto">${b(k(n.prose,`${n.ar} — ${n.prose}`))}</small>
        </div>
        <div class="field">
          <label for="bp-structure">
            <span>${k(`Song Structure (routes to Lyrics meta-tags)`,`هيكل الأغنية (يوجه وسوم الكلمات)`)}</span>
            <button type="button" class="btn btn-xs" id="bp-send-structure">${o(`lyrics`)}${k(`Send skeleton to Lyrics`,`أرسل الهيكل للكلمات`)}</button>
          </label>
          <select class="select" id="bp-structure">
            ${t.map(e=>`<option value="${e.id}" ${u.structure===e.id?`selected`:``}>${b(S(e.label))}</option>`).join(``)}
          </select>
          <input class="input" id="bp-era" aria-label="${k(`Era and sonic signature notes`,`ملاحظات الحقبة والبصمة الصوتية`)}" dir="ltr" value="${b(u.eraNotes||``)}" placeholder="${k(`Era / sonic signature notes (artist-free, e.g. late-70s analog tape warmth)…`,`بصمة الحقبة بدون أسماء فنانين (مثلاً: دفء شريط السبعينيات التناظري)…`)}" />
        </div>
      </div>

      <div class="pal-section">
        <div class="row-between">
          <span class="eyebrow">${k(`Mood / Emotion (recommended max ${D(3)} · active: ${D(u.moods.length)})`,`المزاج والشعور (الموصى به حتى ${D(3)} · المختار: ${D(u.moods.length)})`)}</span>
          <input class="input bp-mini-search" id="bp-mood-filter" aria-label="${k(`Filter moods`,`تصفية المزاج`)}" value="${b(N)}" placeholder="${k(`Filter 52 moods…`,`ابحث في ٥٢ مزاجاً…`)}" />
        </div>
        <div class="pal-pills" id="bp-mood-list">
          ${$(r,u.moods,`bp-mood`,`bp-mood`)}
        </div>
      </div>`}if(n===`genre`){let e=A.filter(e=>g===`all`||e.group===g);return`
      <div class="pal-bar">
        <div class="chips" id="pal-groups">
          ${E.map(e=>`<button type="button" class="chip ${g===e.id?`on`:``}" data-pal-group="${e.id}" id="pal-grp-${e.id}">${b(k(e.en,e.ar))}</button>`).join(``)}
        </div>
        <label class="switch small"><input type="checkbox" id="pal-sync-rig" ${y?`checked`:``} /><span class="track"></span>${k(`Load recommended guitar & strings`,`تحميل الجيتار والوتريات الموصى بها`)}</label>
      </div>
      <div class="pal-grid" role="listbox" aria-label="${k(`Genre blueprints`,`قوالب الأنواع الموسيقية`)}">
        ${e.map(e=>{let t=m.genre===e.id,n=e.route===`firewall`?`badge-amber`:e.route===`regional`?`badge-blue`:``,r=e.route===`firewall`?k(`Firewall`,`عزل`):e.route===`regional`?k(`Regional`,`إقليمي`):k(`General`,`عام`);return`<button type="button" role="option" aria-selected="${t}" class="pal-tile ${t?`on`:``}" data-pal-genre="${e.id}" id="pal-genre-${e.id}">
            <span class="pal-tile-top"><strong dir="auto">${b(S(e.name))}</strong><span class="badge ${n}">${b(r)}</span></span>
            <small dir="auto">${b(S(e.sub))}</small>
          </button>`}).join(``)}
      </div>`}if(n===`guitar`){let e=m.guitarKind===`none`;return`
      <div class="pal-section">
        <span class="eyebrow">${k(`1 · Guitar kind & tone`,`١ · نوع الجيتار وطابعه`)}</span>
        <div class="pal-pills">
          ${c.map(e=>`<button type="button" class="pal-pill ${m.guitarKind===e.id?`on`:``}" data-pal-gk="${e.id}" id="pal-gk-${e.id}">${b(S(e.name))}</button>`).join(``)}
        </div>
      </div>
      <div class="pal-section ${e?`is-disabled`:``}">
        <span class="eyebrow">${k(`2 · Playing style (ADSR articulation)`,`٢ · أسلوب العزف والنطق الحركي`)}</span>
        <div class="pal-pills">
          ${p.map(t=>`<button type="button" class="pal-pill ${m.guitarStyle===t.id?`on`:``}" data-pal-gs="${t.id}" id="pal-gs-${t.id}" ${e?`disabled`:``}>${b(S(t.name))}</button>`).join(``)}
        </div>
      </div>
      <div class="pal-section ${e?`is-disabled`:``}">
        <span class="eyebrow">${k(`3 · Mix placement (1–3 kHz vocal pocket protection)`,`٣ · التموضع الزمني (حماية جيب الغناء 1–3 kHz)`)}</span>
        <div class="pal-pills">
          ${f.map(t=>`<button type="button" class="pal-pill ${m.guitarWhere===t.id?`on`:``}" data-pal-gw="${t.id}" id="pal-gw-${t.id}" ${e?`disabled`:``}>${b(S(t.name))}</button>`).join(``)}
        </div>
      </div>
      <div class="pal-clause">
        <code dir="ltr">${z?b(z):`<span class="faint">${k(`Pick a guitar kind above to preview its kinetic v6 clause…`,`اختر نوع جيتار بالأعلى لمعاينة صياغته الحركية لـ v6…`)}</span>`}</code>
        <button type="button" class="btn btn-xs" id="pal-inject-guitar" ${e?`disabled`:``}>${o(`plus`)}${k(`Inject guitar only`,`أدرج الجيتار فقط`)}</button>
      </div>`}if(n===`strings`){let e=m.stringSection===`none`;return`
      <div class="pal-section">
        <span class="eyebrow">${k(`1 · Strings section & ensemble size`,`١ · قسم الوتريات وحجم الفرقة`)}</span>
        <div class="pal-pills">
          ${M.map(e=>`<button type="button" class="pal-pill ${m.stringSection===e.id?`on`:``}" data-pal-ss="${e.id}" id="pal-ss-${e.id}">${b(S(e.name))}</button>`).join(``)}
        </div>
      </div>
      <div class="pal-section ${e?`is-disabled`:``}">
        <span class="eyebrow">${k(`2 · Bowing & articulation style`,`٢ · أسلوب القوس والتعبير`)}</span>
        <div class="pal-pills">
          ${j.map(t=>`<button type="button" class="pal-pill ${m.stringStyle===t.id?`on`:``}" data-pal-st="${t.id}" id="pal-st-${t.id}" ${e?`disabled`:``}>${b(S(t.name))}</button>`).join(``)}
        </div>
      </div>
      <div class="pal-section ${e?`is-disabled`:``}">
        <span class="eyebrow">${k(`3 · Mix placement (1–3 kHz vocal pocket protection)`,`٣ · التموضع الزمني (حماية جيب الغناء 1–3 kHz)`)}</span>
        <div class="pal-pills">
          ${f.map(t=>`<button type="button" class="pal-pill ${m.stringWhere===t.id?`on`:``}" data-pal-sw="${t.id}" id="pal-sw-${t.id}" ${e?`disabled`:``}>${b(S(t.name))}</button>`).join(``)}
        </div>
      </div>
      <div class="pal-clause">
        <code dir="ltr">${V?b(V):`<span class="faint">${k(`Pick a strings section above to preview its kinetic v6 clause…`,`اختر قسم وتريات بالأعلى لمعاينة صياغته الحركية لـ v6…`)}</span>`}</code>
        <button type="button" class="btn btn-xs" id="pal-inject-strings" ${e?`disabled`:``}>${o(`plus`)}${k(`Inject strings only`,`أدرج الوتريات فقط`)}</button>
      </div>`}if(n===`sound`){let e=H?new Set(r.map(e=>e.toLowerCase())):null,t=F?w.filter(e=>e.toLowerCase().includes(F.toLowerCase())):w.slice(0,32),n=O(u,m);return`
      <div class="bp-grid-2">
        <div class="field">
          <label for="bp-prod">${k(`Studio Production Style (“Live Band” → “Acoustic Studio Band”)`,`أسلوب الإنتاج الاستوديوي`)}</label>
          <select class="select" id="bp-prod">
            ${i.map(e=>`<option value="${b(e)}" ${u.productionStyle===e?`selected`:``}>${b(e)}</option>`).join(``)}
          </select>
        </div>
        <div class="field">
          <label for="bp-mix">${k(`Mix / Master Character`,`طابع المزج والماسترنغ`)}</label>
          <select class="select" id="bp-mix">
            ${Y.map(e=>`<option value="${b(e)}" ${u.mixMaster===e?`selected`:``}>${b(e)}</option>`).join(``)}
          </select>
        </div>
      </div>

      <div class="pal-section">
        <span class="eyebrow">${k(`Adaptive v6 Spectral Compensation Profile (counters 2–12 kHz roll-off)`,`ملف التعويض الطيفي التكيفي لـ v6 (يعالج انحدار 2–12 kHz)`)}</span>
        <div class="bp-spectral-grid">
          ${Object.values(J).map(e=>`
            <button type="button" class="pal-tile ${n===e.id?`on`:``}" data-bp-prof="${e.id}" id="bp-prof-${e.id}">
              <span class="pal-tile-top"><strong>${b(S(e.label))}</strong><span class="badge badge-amber" dir="ltr">${b(e.short)}</span></span>
              <small class="mono" dir="ltr">${b(e.clause)}</small>
            </button>`).join(``)}
        </div>
      </div>

      <div class="pal-section">
        <div class="row-between">
          <span class="eyebrow">${k(`Additional Active Instruments (cap ${D(5)} · selected: ${D(u.instruments.length)})`,`آلات نشطة إضافية (السقف ${D(5)} · المختار: ${D(u.instruments.length)})`)}</span>
          <input class="input bp-mini-search" id="bp-inst-filter" aria-label="${k(`Filter instruments`,`تصفية الآلات`)}" value="${b(F)}" placeholder="${k(`Search 84 instruments…`,`ابحث في ٨٤ آلة…`)}" />
        </div>
        ${H?`<p class="faint small">${k(`Minus-One (-1) guard active: 12 melodic solo lead instruments are locked out to keep 1–3 kHz open.`,`حاجز المرافقة (-1) مفعّل: تم حجب ١٢ آلة صولو لحنية لإبقاء جيب الغناء مفتوحاً.`)}</p>`:``}
        <div class="pal-pills" id="bp-inst-list">
          ${$(t,u.instruments,`bp-inst`,`bp-inst`,e)}
        </div>
      </div>`}return n===`vocals`?`
      <div class="bp-grid-2">
        <div class="field">
          <label for="bp-vtype">${k(`Vocal Type (Strictly Gender-Neutral)`,`نوع الغناء (محايد تماماً بلا تحديد جنس)`)}</label>
          <select class="select" id="bp-vtype">
            ${C.map(e=>`<option value="${e.id}" ${u.vocalType===e.id?`selected`:``}>${b(S(e.label))}</option>`).join(``)}
          </select>
        </div>
        <div class="field">
          <label for="bp-dialect">${k(`Slot-4 Vocal Dialect Context (Firewall-guarded)`,`سياق اللهجة الغنائية في الخانة ٤ (مع عزل تلقائي)`)}</label>
          <select class="select" id="bp-dialect">
            ${d.map(e=>`<option value="${e.id}" ${u.dialectCtx===e.id?`selected`:``}>${b(S(e.label))}</option>`).join(``)}
          </select>
        </div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${k(`Vocal Character (max ${D(2)} · active: ${D(u.vocalChars.length)})`,`طابع الأداء الصوتي (بحد أقصى ${D(2)} · المختار: ${D(u.vocalChars.length)})`)}</span>
        <div class="pal-pills">${$(s,u.vocalChars,`bp-vchar`,`bp-vchar`)}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${k(`Studio Vocal Effects & Layers`,`مؤثرات وطبقات الغناء الاستوديوية`)}</span>
        <div class="pal-pills">${$(h,u.vocalEffects,`bp-vfx`,`bp-vfx`)}</div>
      </div>`:n===`groove`?`
      <div class="pal-section">
        <span class="eyebrow">${k(`Drum Design (Pro · max 2)`,`تصميم الطبول والإيقاع (Pro)`)}</span>
        <div class="pal-pills">${$(G,u.drums,`bp-drum`,`bp-drum`)}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${k(`Groove Feel & Subdivision`,`إحساس الجيب والتقسيم الإيقاعي`)}</span>
        <div class="pal-pills">${$(I,u.groove,`bp-groove`,`bp-groove`)}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${k(`Bass & Low-End Lock`,`تصميم الباص وقفل الترددات الدنيا`)}</span>
        <div class="pal-pills">${$(U,u.bass,`bp-bass`,`bp-bass`)}</div>
      </div>
      <div class="pal-section">
        <span class="eyebrow">${k(`Synth & Keys Texture`,`ملمس البيانو والسينث`)}</span>
        <div class="pal-pills">${$(v,u.keys,`bp-keys`,`bp-keys`)}</div>
      </div>`:`
    <div class="pal-section">
      <span class="eyebrow">${k(`Quarter-Tone-Safe Harmony Color (Zero explicit Major/Minor/Maqam locks)`,`ألوان هارمونية آمنة لأرباع التون (بلا سلالم أو مقامات مقفلة)`)}</span>
      <div class="pal-pills">${$(X,u.harmony,`bp-harm`,`bp-harm`)}</div>
    </div>
    <div class="pal-section">
      <span class="eyebrow">${k(`Arrangement Form & Payoff`,`بنية التوزيع والذروة`)}</span>
      <div class="pal-pills">${$(B,u.form,`bp-form`,`bp-form`)}</div>
    </div>
    <div class="pal-section">
      <span class="eyebrow">${k(`Ear-Candy & Turnaround Motifs`,`التفاصيل السمعية وحوارات الفواصل`)}</span>
      <div class="pal-pills">${$(W,u.earCandy,`bp-candy`,`bp-candy`)}</div>
    </div>
    <div class="pal-section">
      <span class="eyebrow">${k(`Space, Delay & Room Depth`,`الفضاء المكاني والصدى المنضبط`)}</span>
      <div class="pal-pills">${$(K,u.space,`bp-space`,`bp-space`)}</div>
    </div>`}function Se({song:e,bp:t,pal:r,showProposals:i}){let a=A.find(e=>e.id===r.genre),s=c.find(e=>e.id===r.guitarKind)||c[0],l=p.find(e=>e.id===r.guitarStyle)||p[0],u=M.find(e=>e.id===r.stringSection)||M[0],d=j.find(e=>e.id===r.stringStyle)||j[0],f=!!(e.karaoke||t.goal===`Pure -1 Backing Track (Minus-One)`),m=V(r,f),h=n(e,t,r),g=t.subgenre||t.genre||(a?S(a.name):k(`Custom genre`,`نوع مخصص`)),_=s.id===`none`?k(`No guitar`,`بدون جيتار`):`${S(s.name)} · ${S(l.name)}`,v=u.id===`none`?k(`No strings`,`بدون وتريات`):`${S(u.name)} · ${S(d.name)}`,y=J[O(t,r)]||J.profile_a_warm_acoustic;return`
    ${m?`<div class="finding lv-warn pal-warn"><span class="lv">${o(`alert`)}</span><span>${b(S(m))}</span><span></span></div>`:``}
    <div class="pal-foot-bar">
      <div class="chips pal-summary">
        <button type="button" class="chip on" data-lane="core" id="pal-sum-core">${o(`bolt`)}<span>${b(g)}</span></button>
        <button type="button" class="chip ${s.id===`none`?``:`on`}" data-lane="guitar" id="pal-sum-guitar">${o(`guitar`)}<span>${b(_)}</span></button>
        <button type="button" class="chip ${u.id===`none`?``:`on`}" data-lane="strings" id="pal-sum-strings">${o(`strings`)}<span>${b(v)}</span></button>
        <span class="badge badge-amber" dir="ltr" title="${b(y.clause)}">${b(y.short)}</span>
      </div>
      <div class="row">
        <button type="button" class="btn btn-sm btn-ghost" id="bp-toggle-props">${o(`sparkle`)}${i?k(`Hide 3 proposals`,`إخفاء المقترحات الـ٣`):k(`Show 3 proposals`,`عرض المقترحات الـ٣`)}</button>
        ${a?.libCat?`<a class="btn btn-sm btn-ghost" href="#/library?cat=${a.libCat}" id="pal-lib-cat">${o(`library`)}${k(`20 family prompts`,`٢٠ أمراً من العائلة`)}</a>`:``}
        <button type="button" class="btn btn-sm btn-primary" id="pal-apply-all">${o(`check`)}${k(`Apply Proposal 1`,`طبّق المقترح ١`)}</button>
      </div>
    </div>

    ${i?`
    <div class="bp-proposals" id="bp-proposals">
      ${h.map((t,n)=>{let r=ce(t.style,t.exclude,{...de(e),route:t.route}),i=J[t.mixProfile]?.short||`Profile A`;return`
        <div class="bp-prop">
          <div class="bp-prop-head">
            <strong dir="auto">${b(S(t.title))}</strong>
            <div class="row">
              <span class="badge">${D(t.style.length)} ${k(`chars`,`حرف`)}</span>
              <span class="badge badge-green">${k(`Score`,`النتيجة`)} ${D(r.score)}</span>
              <span class="badge badge-amber" dir="ltr">${b(i)}</span>
              <button type="button" class="btn btn-xs btn-primary" data-apply-prop="${n}" id="bp-apply-prop-${n}">${o(`check`)}${k(`Apply`,`تطبيق`)}</button>
            </div>
          </div>
          <p class="bp-prop-text mono" dir="ltr">${b(t.style)}</p>
        </div>`}).join(``)}
    </div>`:``}`}function Ce(e){u({title:k(`Load a prompt from the library`,`حمّل أمراً من المكتبة`),wide:!0,body:`<label class="input-icon">${o(`search`)}<input class="input" id="lp-search" type="search" placeholder="${k(`Search 800 prompts — genre, instrument, mood…`,`ابحث في ٨٠٠ أمر — نوع، آلة، مزاج…`)}" autocomplete="off" /></label>
      <div id="lp-results" class="lp-results"><div class="view-loading"><span class="spinner"></span></div></div>`,onMount:async t=>{let n=t.querySelector(`#lp-search`),r=t.querySelector(`#lp-results`),i;try{i=await ge()}catch(e){r&&(r.innerHTML=`<p class="small red">${b(k(`Could not load prompt library`,`تعذر تحميل مكتبة الأوامر`))}: ${b(e.message)}</p>`);return}if(!t.open)return;let a=()=>{let e=n.value.trim().toLowerCase().split(/\s+/).filter(Boolean),t=i.prompts.filter(t=>e.every(e=>t.search.includes(e))).slice(0,40);r.innerHTML=t.length?t.map(e=>`
          <button type="button" class="lp-item" data-id="${e.id}" id="lp-${e.id}">
            <span class="row-between"><strong>${b(e.title)}</strong><span class="faint mono small">${D(e.chars)}</span></span>
            <span class="faint small">${b(i.catMap[e.cat].name)}</span>
            <span class="lp-text mono" dir="ltr">${b(e.text)}</span>
          </button>`).join(``):`<p class="faint">${k(`No prompts match.`,`لا توجد أوامر مطابقة.`)}</p>`};a(),n.focus(),n.addEventListener(`input`,a),r.addEventListener(`click`,n=>{let r=n.target.closest(`[data-id]`);if(!r)return;let a=i.prompts.find(e=>e.id===r.dataset.id);e(a,i.catMap[a.cat],Z(a)),t.close()})}})}var we=[`autotune`,`harsh distortion`,`muddy low-mids`,`EDM drop`,`trap hi-hats`,`lo-fi hiss`,`harsh clipping`,`mumble`,`spoken word`];function Te(t,i,a){let s={...ae,...i.blueprint||{}},c={...l,...i.palette||{}},u=`core`,d=`all`,f=!0,p=``,h=``,v=!0;t.innerHTML=`
  <div class="style-layout">
    <div class="stack">
      <section class="card palette-rack" id="palette-rack" aria-labelledby="pal-h">
        <div class="card-head pal-head">
          <div>
            <h2 id="pal-h">${o(`bolt`)}${k(`Studio Blueprint Architect · v6 Calibrated`,`مهندس المخطط الاستوديوي · معاير لـ v6`)}</h2>
            <p class="card-sub">${k(`8 Quick Studio Cores, 7 calibrated modules, Guitars & Strings rig, and 3 ready proposals.`,`٨ أنوية استوديو سريعة، ٧ وحدات معايرة، الجيتار والوتريات، و٣ مقترحات جاهزة.`)}</p>
          </div>
          <div class="seg seg-sm" id="bp-tiers" role="group" aria-label="${k(`Complexity tier`,`مستوى التفصيل`)}">
            ${se.map(e=>`<button type="button" data-tier="${e.id}" id="bp-tier-${e.id}" class="${s.tier===e.id?`on`:``}" title="${b(S(e.desc))}">${b(S(e.label))}</button>`).join(``)}
          </div>
        </div>

        <div class="bp-cores-wrap">
          <span class="eyebrow">${k(`Quick Studio Cores (1-click calibrated rigs)`,`أنوية الاستوديو السريعة (ضبط فوري متكامل)`)}</span>
          <div class="bp-cores" id="bp-cores">
            ${y.map(e=>`
              <button type="button" class="bp-core ${s.coreId===e.id?`on`:``}" data-core="${e.id}" id="bp-core-${e.id}">
                <span class="bp-core-title" dir="auto">${b(S(e.label))}</span>
                <span class="bp-core-meta"><span class="badge" dir="ltr">${b(e.model)}</span><span class="badge badge-amber" dir="ltr">${b(J[e.mixProfile]?.short||`A`)}</span></span>
              </button>`).join(``)}
          </div>
        </div>

        <div class="seg pal-lanes-bar" id="pal-lanes" role="tablist" aria-label="${k(`Blueprint modules`,`وحدات المخطط`)}"></div>
        <div id="pal-body" class="pal-body"></div>
        <div id="pal-foot" class="pal-foot"></div>
      </section>

      <section class="card" aria-labelledby="st-h">
        <div class="card-head">
          <div><h2 id="st-h">${o(`sliders`)}${k(`Style of Music`,`صندوق الأسلوب`)}</h2><p class="card-sub">${k(`Custom Mode · ${H.styleMin}–${H.styleIdeal} characters (cap ${H.styleMax}) · weight decays left to right`,`Custom Mode · ${D(H.styleMin)}–${D(H.styleIdeal)} حرفاً (سقف ${D(H.styleMax)}) · الوزن يتناقص من اليسار لليمين`)}</p></div>
          <div class="row">
            <button class="btn btn-sm btn-ghost" id="st-library" type="button">${o(`library`)}${k(`Library`,`المكتبة`)}</button>
            <button class="btn btn-sm btn-ghost" id="st-ai" type="button">${o(`sparkle`)}${k(`AI 3-Draft`,`٣ مسودات ذكية`)}</button>
            <button class="btn btn-sm" id="st-copy" type="button">${o(`copy`)}${k(`Copy`,`نسخ`)}</button>
          </div>
        </div>
        <textarea class="textarea code" id="st-style" rows="7" spellcheck="false" dir="ltr" placeholder="Late-night neo-soul studio ballad, warm close-miked lead vocal; laid-back behind-the-beat rimshot and kick locked with gliding fingerstyle bass; close-miked felt piano…">${b(i.style)}</textarea>
        <div class="meter-wrap">
          <div class="meter" id="st-meter" aria-hidden="true">
            <span class="zone" style="inset-inline-start:${H.styleMin/H.styleMax*100}%; width:${(H.styleIdeal-H.styleMin)/H.styleMax*100}%"></span>
            <span class="fill" id="st-fill"></span>
            <span class="tick" style="inset-inline-start:${H.styleFloor/H.styleMax*100}%"></span>
          </div>
          <div class="meter-labels"><span>0</span><span>${H.styleFloor}</span><span>${H.styleMin}</span><span>${H.styleIdeal}</span><span>${H.styleMax}</span></div>
        </div>
        <div class="front-window" id="st-front" dir="ltr"></div>
        <div class="row quick-fixes">
          <button class="btn btn-xs" data-fix="scrub-forbidden" id="st-fix-forbidden" type="button">${o(`wand`)}${k(`Clean forbidden terms`,`تنظيف المحظورات`)}</button>
          <button class="btn btn-xs" data-fix="append-spectral" id="st-fix-spectral" type="button">${o(`wand`)}${k(`Append v6 spectral clause`,`أضف جملة التعويض الطيفي`)}</button>
          <button class="btn btn-xs" data-fix="move-negations" id="st-fix-neg" type="button">${o(`wand`)}${k(`Move negations to Exclude`,`انقل النفي إلى الاستبعاد`)}</button>
          ${i.karaoke?`<button class="btn btn-xs" data-fix="karaoke-phrase" id="st-fix-kara" type="button">${o(`wand`)}${k(`Insert -1 accompaniment wording`,`أدرج صياغة المرافقة -1`)}</button>`:``}
        </div>
      </section>

      <section class="card" aria-labelledby="ex-h">
        <div class="card-head">
          <div><h2 id="ex-h">${o(`shield`)}${k(`Exclude Styles Firewall`,`جدار الاستبعادات Exclude Styles`)}</h2><p class="card-sub">${k(`Bare nouns, auto-strips “no”. 2–4 decisive items.`,`أسماء مجردة بلا no. من ٢ إلى ٤ عناصر حاسمة.`)}</p></div>
          <button class="btn btn-sm" id="ex-copy" type="button">${o(`copy`)}${k(`Copy`,`نسخ`)}</button>
        </div>
        <textarea class="textarea code" id="st-exclude" rows="2" spellcheck="false" dir="ltr" placeholder="darbuka, tabla, riq, oriental percussion">${b(i.exclude)}</textarea>
        <div class="stack-sm ex-suggest">
          <div class="chips" id="ex-presets">
            ${pe.map(e=>`<button class="chip" id="ex-preset-${e.id}" data-addex="${b(e.value)}" type="button" title="${b(e.value)}">${o(`shield`)}${b(S(e.label))}</button>`).join(``)}
          </div>
          <div class="row" id="ex-firewall-row" ${i.route===`firewall`?``:`hidden`}><span class="eyebrow">${k(`Firewall`,`جدار العزل`)}</span><button class="chip" id="ex-add-firewall" data-addex="${ue.join(`, `)}" type="button">${o(`plus`)}${ue.join(`, `)}</button></div>
          ${i.karaoke?`<div class="row"><span class="eyebrow">-1</span><button class="chip" id="ex-add-karaoke" data-addex="${z.join(`, `)}" type="button">${o(`plus`)}${z.join(`, `)}</button></div>`:``}
          <div class="chips" id="ex-chips">${we.map((e,t)=>`<button class="chip" id="ex-chip-${t}" data-addex="${e}" type="button">${o(`plus`)}${e}</button>`).join(``)}</div>
        </div>
      </section>

      <details class="card composer" id="composer" ${i.style?``:`open`}>
        <summary class="card-head composer-summary" id="composer-toggle">
          <div><h2>${o(`layers`)}${k(`6-slot manual composer`,`مترجم الخانات الست اليدوي`)}</h2><p class="card-sub">${k(`Fine-tune individual slots directly, then apply to the Style Box.`,`عدّل كل خانة يدوياً ثم طبّقها على صندوق الأسلوب.`)}</p></div>
          <span class="chev">${o(`arrow`)}</span>
        </summary>
        <div class="slots">
          ${fe.map(e=>`
          <div class="slot" data-slot="${e.id}">
            <div class="slot-head"><span class="slot-n">${D(e.n)}</span><div><strong>${b(S(e.title))}</strong><p class="faint small">${b(S(e.hint))}</p></div></div>
            <textarea class="textarea code slot-input" rows="2" dir="ltr" id="slot-${e.id}" data-slot-input="${e.id}" placeholder="${b(e.placeholder)}">${b(i.slots?.[e.id]||``)}</textarea>
            <div class="chips">${e.chips.map((t,n)=>`<button class="chip" type="button" id="slot-chip-${e.id}-${n}" data-chip="${e.id}" data-val="${b(t)}">${o(`plus`)}${b(t.length>60?t.slice(0,58)+`…`:t)}</button>`).join(``)}</div>
          </div>`).join(``)}
        </div>
        <div class="composer-foot">
          <label class="switch"><input type="checkbox" id="slot-vfirst" ${i.vocalsFirst?`checked`:``} /><span class="track"></span>${k(`Vocals-first override (dense arrangements)`,`قاعدة الصوت أولاً (للتوزيعات الكثيفة)`)}</label>
          <div class="copy-block"><div class="copy-head"><span class="eyebrow">${k(`Preview`,`معاينة`)} · <span id="slot-count">0</span> ${k(`chars`,`حرف`)}</span>
            <button class="btn btn-sm btn-primary" id="slot-apply" type="button">${o(`check`)}${k(`Apply to Style Box`,`طبّق على صندوق الأسلوب`)}</button></div>
            <pre id="slot-preview"></pre></div>
        </div>
      </details>
    </div>

    <aside class="analysis-col">
      <section class="card analysis-card" aria-labelledby="an-h">
        <div class="analysis-top">
          <div id="st-score"></div>
          <div><h2 id="an-h">${k(`Style analysis`,`تحليل الأسلوب`)}</h2><p class="card-sub">${k(`Calibrated v2.0 guardrails`,`حواجز v2.0 المعايرة`)}</p></div>
        </div>
        <dl class="metrics" id="st-metrics"></dl>
        <div id="st-findings"></div>
      </section>
    </aside>
  </div>`;let x=t.querySelector(`#st-style`),C=t.querySelector(`#st-exclude`),E=t.querySelector(`#pal-lanes`),j=t.querySelector(`#pal-body`),M=t.querySelector(`#pal-foot`),I=()=>{let e=t.querySelector(`#ex-firewall-row`);e&&(e.hidden=i.route!==`firewall`);let n=ce(x.value,C.value,de(i)),r=x.value.trim().length,o=t.querySelector(`#st-fill`);o.style.width=`${Math.min(100,r/H.styleMax*100)}%`,o.className=`fill ${r>=H.styleMin&&r<=H.styleIdeal?`ok`:r>H.styleIdeal?`over`:``}`;let s=x.value.trim();t.querySelector(`#st-front`).innerHTML=s?`<mark title="${k(`First ${H.styleFloor} characters — highest attention weight`,`أول ${D(H.styleFloor)} حرفاً — أعلى وزن انتباه`)}">${b(s.slice(0,H.styleFloor))}</mark>${b(s.slice(H.styleFloor,260))}${s.length>260?`…`:``}`:`<span class="faint">${k(`The first ${H.styleFloor} characters will be highlighted here — keep genre and voice inside.`,`ستظهر أول ${D(H.styleFloor)} حرفاً مظللة هنا — أبقِ النوع والصوت داخلها.`)}</span>`,t.querySelector(`#st-score`).innerHTML=te(s?n.score:null,!1,k(`score`,`النتيجة`));let c=n.metrics;t.querySelector(`#st-metrics`).innerHTML=`
      <div><dt>${k(`Characters`,`الأحرف`)}</dt><dd>${D(c.chars)}</dd></div>
      <div><dt>${k(`Sentences`,`الجمل`)}</dt><dd>${D(c.sentences||0)}</dd></div>
      <div><dt>${k(`Players`,`الآلات`)}</dt><dd>${D(c.instruments||0)}</dd></div>
      <div><dt>${k(`Rules`,`القواعد`)}</dt><dd class="${c.forbiddenCount?`red`:s?`green`:``}">${s?c.forbiddenCount?D(c.forbiddenCount):k(`Clean`,`سليم`):`—`}</dd></div>`,t.querySelector(`#st-findings`).innerHTML=ne(n.findings),a.refreshBadges()},L=()=>Object.fromEntries(fe.map(e=>[e.id,t.querySelector(`#slot-${e.id}`).value])),B=(e={})=>{fe.forEach(n=>{let r=t.querySelector(`#slot-${n.id}`);r&&e[n.id]!=null&&(r.value=e[n.id])})},V=t.querySelector(`#slot-vfirst`),U=()=>{let e=F(L(),V.checked);t.querySelector(`#slot-preview`).textContent=e||k(`Fill the slots to compose a brief…`,`املأ الخانات لتركيب الموجز…`),t.querySelector(`#slot-count`).textContent=D(e.length)},W=()=>({style:x.value,exclude:C.value,route:i.route,slots:{...i.slots||{}},palette:{...c},blueprint:JSON.parse(JSON.stringify(s)),family:i.settings?.family||`polished`}),G=e=>{c={...e.palette},s={...e.blueprint},x.value=e.style,C.value=e.exclude,B(e.slots),q(i.id,{style:e.style,exclude:e.exclude,route:e.route,slots:e.slots,palette:{...c},blueprint:{...s},settings:{...i.settings,family:e.family}}),X(),U(),I()},K=(e,t,n={})=>{e!=null&&(x.value=e),t!=null&&(C.value=t),q(i.id,{style:x.value,exclude:C.value,...n}),I()},Y=g(()=>{q(i.id,{blueprint:{...s},palette:{...c}})},100),X=()=>{t.querySelectorAll(`#bp-tiers [data-tier]`).forEach(e=>e.classList.toggle(`on`,e.dataset.tier===s.tier)),t.querySelectorAll(`#bp-cores [data-core]`).forEach(e=>e.classList.toggle(`on`,e.dataset.core===s.coreId));let e=be(s.tier);e.some(e=>e.id===u)||(u=`core`),E.innerHTML=e.map(e=>`
      <button type="button" role="tab" aria-selected="${u===e.id}" data-lane="${e.id}" id="pal-lane-${e.id}" class="${u===e.id?`on`:``}">${o(e.icon)}${k(e.en,e.ar)}</button>
    `).join(``),j.innerHTML=xe({lane:u,song:i,bp:s,pal:c,genreGroup:d,syncRig:f,moodFilter:h,instFilter:p}),M.innerHTML=Se({song:i,bp:s,pal:c,showProposals:v})},me=(e,t)=>{let n=W();K(e.style,e.exclude,{palette:{...c},blueprint:{...s,mixProfile:e.mixProfile},route:e.route,settings:{...i.settings,scenario:e.scenario||i.settings.scenario},pipeline:{...i.pipeline,style:!0}}),m(t||k(`Calibrated blueprint applied to Style Box`,`تم تطبيق المخطط المعاير على صندوق الأسلوب`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(n)})},Z=t.querySelector(`#palette-rack`);Z.addEventListener(`change`,e=>{let t=e.target.id;if(t===`pal-sync-rig`)f=e.target.checked;else if(t===`bp-genre`){s.genre=e.target.value;let t=_[s.genre]||[];s.subgenre=t[0]||``,s.coreId=``,s.mixProfile=O(s,c),Y(),X()}else t===`bp-subgenre`?(s.subgenre=e.target.value,s.coreId=``,Y(),X()):t===`bp-goal`?(s.goal=e.target.value,s.goal===`Pure -1 Backing Track (Minus-One)`&&(s.instruments=s.instruments.filter(e=>!r.some(t=>t.toLowerCase()===e.toLowerCase()))),Y(),X()):t===`bp-structure`?(s.structure=e.target.value,Y(),X()):t===`bp-prod`?(s.productionStyle=e.target.value,s.coreId=``,Y(),X()):t===`bp-mix`?(s.mixMaster=e.target.value,Y(),X()):t===`bp-vtype`?(s.vocalType=e.target.value,Y(),X()):t===`bp-dialect`?(s.dialectCtx=e.target.value,Y(),X()):(t===`bp-energy`||t===`bp-era`)&&X()}),Z.addEventListener(`input`,e=>{let t=e.target.id;if(t===`bp-energy`){s.energy=Number(e.target.value),e.target.style.setProperty(`--p`,`${(s.energy-1)/9*100}%`);let t=P[s.energy]||P[5],n=Z.querySelector(`#bp-energy-num`),r=Z.querySelector(`#bp-energy-prose`);n&&(n.textContent=`${D(s.energy)} / ${D(10)}`),r&&(r.textContent=k(t.prose,`${t.ar} — ${t.prose}`)),Y()}else if(t===`bp-era`)s.eraNotes=e.target.value,Y();else if(t===`bp-mood-filter`){h=e.target.value;let t=Z.querySelector(`#bp-mood-list`),n=h?T.filter(e=>e.toLowerCase().includes(h.toLowerCase())):T.slice(0,26);t&&(t.innerHTML=$(n,s.moods,`bp-mood`,`bp-mood`))}else if(t===`bp-inst-filter`){p=e.target.value;let t=Z.querySelector(`#bp-inst-list`),n=i.karaoke||s.goal===`Pure -1 Backing Track (Minus-One)`?new Set(r.map(e=>e.toLowerCase())):null,a=p?w.filter(e=>e.toLowerCase().includes(p.toLowerCase())):w.slice(0,32);t&&(t.innerHTML=$(a,s.instruments,`bp-inst`,`bp-inst`,n))}}),Z.addEventListener(`click`,t=>{let r=t.target.closest(`[data-tier]`);if(r){s.tier=r.dataset.tier,Y(),X();return}let o=t.target.closest(`[data-core]`);if(o){let e=y.find(e=>e.id===o.dataset.core);if(!e)return;let t=W();s={...s,...e.blueprint,coreId:e.id,mixProfile:e.mixProfile},f&&e.palette&&(c={...c,...e.palette});let r=n(i,s,c)[0];K(r.style,r.exclude,{palette:{...c},blueprint:{...s},route:e.route||r.route,settings:{...i.settings,model:e.model,scenario:e.scenario}}),X(),m(k(`Loaded Quick Studio Core: ${S(e.label)}`,`تم تحميل النواة السريعة: ${S(e.label)}`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(t)});return}let l=t.target.closest(`[data-lane]`);if(l){u=l.dataset.lane,X();return}if(t.target.closest(`#bp-toggle-props`)){v=!v,X();return}let p=t.target.closest(`[data-apply-prop]`);if(p){let e=Number(p.dataset.applyProp),t=n(i,s,c);t[e]&&me(t[e],k(`Applied ${S(t[e].title)}`,`تم تطبيق ${S(t[e].title)}`));return}if(t.target.closest(`#bp-send-structure`)){let e=i.lyrics||``,t=he(s.structure,c,{instrumental:i.instrumental||i.karaoke}),n=e.trim()?`${e.trim()}\n\n${t}`:t;q(i.id,{lyrics:n,blueprint:{...s}}),a.refreshBadges(),m(k(`Structure meta-tag skeleton sent to Lyrics Box`,`تم إرسال هيكل الوسوم المركبة إلى صندوق الكلمات`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>{q(i.id,{lyrics:e}),a.refreshBadges()}});return}let h=t.target.closest(`[data-bp-pulse]`);if(h&&!h.disabled){s.pulse=h.dataset.bpPulse,Y(),X();return}let g=t.target.closest(`[data-bp-prof]`);if(g){s.mixProfile=g.dataset.bpProf,Y(),X();return}for(let[e,n,r]of[[`bpMood`,`moods`,3],[`bpInst`,`instruments`,5],[`bpVchar`,`vocalChars`,2],[`bpVfx`,`vocalEffects`,3],[`bpDrum`,`drums`,2],[`bpGroove`,`groove`,2],[`bpBass`,`bass`,2],[`bpKeys`,`keys`,2],[`bpHarm`,`harmony`,2],[`bpForm`,`form`,2],[`bpCandy`,`earCandy`,2],[`bpSpace`,`space`,2]]){let i=`data-${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}`,a=t.target.closest(`[${i}]`);if(a&&!a.disabled){let{list:t,capped:i}=ye(s[n],a.dataset[e],r);if(i){m(k(`Capped at ${D(r)} items to prevent v6 prompt fatigue`,`الحد الأقصى ${D(r)} عناصر لمنع إرهاق أمر v6`),`err`);return}s[n]=t,Y(),X();return}}let _=t.target.closest(`[data-pal-group]`);if(_){d=_.dataset.palGroup,X();return}let b=t.target.closest(`[data-pal-genre]`);if(b){let e=b.dataset.palGenre,t=W();c.genre=e;let n=A.find(t=>t.id===e);n&&f&&Object.assign(c,n.defaults);let r=N(i,c);B(r.slots),K(r.style,r.exclude,{palette:{...c},slots:r.slots,route:r.route,settings:{...i.settings,family:r.family}}),X(),U(),m(k(`Sonic blueprint loaded into Style Box`,`تم تحميل القالب الصوتي في صندوق الأسلوب`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(t)});return}let C=t.target.closest(`[data-pal-gk]`);if(C){c.guitarKind=C.dataset.palGk,Y(),X();return}let w=t.target.closest(`[data-pal-gs]`);if(w){c.guitarStyle=w.dataset.palGs,Y(),X();return}let T=t.target.closest(`[data-pal-gw]`);if(T){c.guitarWhere=T.dataset.palGw,Y(),X();return}let E=t.target.closest(`[data-pal-ss]`);if(E){c.stringSection=E.dataset.palSs,Y(),X();return}let O=t.target.closest(`[data-pal-st]`);if(O){c.stringStyle=O.dataset.palSt,Y(),X();return}let j=t.target.closest(`[data-pal-sw]`);if(j)c.stringWhere=j.dataset.palSw,Y(),X();else if(t.target.closest(`#pal-inject-guitar`)){let e=ee(c);if(!e)return;let t=W(),n=le(x.value,e,`guitar`);K(n,null,{palette:{...c}}),m(k(`Guitar clause injected into Style Box`,`تم إدراج صياغة الجيتار في صندوق الأسلوب`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(t)})}else if(t.target.closest(`#pal-inject-strings`)){let t=A.find(e=>e.id===c.genre),n=e(c,t?t.route:i.route,i.karaoke);if(!n)return;let r=W(),a=le(x.value,n,`strings`);K(a,null,{palette:{...c}}),m(k(`Strings clause injected into Style Box`,`تم إدراج صياغة الوتريات في صندوق الأسلوب`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(r)})}else if(t.target.closest(`#pal-apply-all`)){let e=n(i,s,c);me(e[0],k(`Applied Proposal 1 to Style Box`,`تم تطبيق المقترح ١ على صندوق الأسلوب`))}});let ge=g(()=>q(i.id,{style:x.value,exclude:C.value}),120);x.addEventListener(`input`,()=>{I(),ge()}),C.addEventListener(`input`,()=>{I(),ge()});let _e=e=>{let t=W(),n=re({style:x.value,exclude:C.value},e);K(n.style,n.exclude),m(k(`Fix applied`,`تم تطبيق الإصلاح`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(t)})};t.addEventListener(`click`,e=>{let n=e.target.closest(`[data-fix]`);if(n){_e(n.dataset.fix);return}let r=e.target.closest(`[data-addex]`);if(r){K(null,oe(C.value,R(r.dataset.addex)));return}let i=e.target.closest(`[data-chip]`);if(i){let e=t.querySelector(`#slot-${i.dataset.chip}`),n=e.value.trim().replace(/[,;.\s]+$/,``);e.value=n?`${n}, ${i.dataset.val}`:i.dataset.val,e.dispatchEvent(new Event(`input`))}});let Q=g(()=>q(i.id,{slots:L(),vocalsFirst:V.checked}),150);t.querySelectorAll(`[data-slot-input]`).forEach(e=>e.addEventListener(`input`,()=>{U(),Q()})),V.addEventListener(`change`,()=>{U(),Q()}),t.querySelector(`#slot-apply`).addEventListener(`click`,()=>{let e=F(L(),V.checked);if(!e){m(k(`Fill at least one slot first`,`املأ خانة واحدة على الأقل`),`err`);return}let t=W();K(e,null),x.scrollIntoView({behavior:`smooth`,block:`center`}),m(k(`Style Box updated from slots`,`تم تحديث صندوق الأسلوب من الخانات`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(t)})}),t.querySelector(`#st-copy`).addEventListener(`click`,e=>ie(x.value,`Style Box`,e.currentTarget)),t.querySelector(`#ex-copy`).addEventListener(`click`,e=>ie(C.value,`Exclude Styles`,e.currentTarget)),t.querySelector(`#st-library`).addEventListener(`click`,()=>Ce((e,t,n)=>{let r=W();K(e.text,oe(C.value,R(t.exclude)),{sourcePromptId:e.id,...i.route===`general`&&n!==`general`?{route:n}:{}}),m(k(`Prompt loaded — tune it to your song`,`تم تحميل الأمر — عدّله ليناسب أغنيتك`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(r)})})),t.querySelector(`#st-ai`).addEventListener(`click`,()=>Ee(i,e=>{let t=W();K(e.style,oe(C.value,R(e.exclude))),e.slots&&(B(e.slots),U(),Q()),m(k(`AI calibrated proposal applied`,`تم تطبيق المقترح الذكي المعاير`),`ok`,{label:k(`Undo`,`تراجع`),onClick:()=>G(t)})})),X(),I(),U()}function Ee(e,t){if(!L(Q))return;let n=null,r=0,i=null;u({title:k(`AI Studio Blueprint Architect · 3 Proposals`,`مهندس المخطط الذكي · ٣ مقترحات معايرة`),wide:!0,body:`
      <div class="field"><label for="ai-idea">${k(`Describe the song (any language)`,`صِف الأغنية (بأي لغة)`)}</label>
        <textarea class="textarea" id="ai-idea" rows="3" dir="auto" placeholder="${k(`e.g. A late-night Kuwaiti or Egyptian love song, intimate close-miked vocal, Rhodes chords and a violin turnaround…`,`مثلاً: أغنية حب كويتية أو مصرية ليلية، صوت حميمي قريب، كوردات رودز وكمان في الفواصل…`)}">${b(e.notes||``)}</textarea></div>
      <div id="ai-out"></div>`,actions:[{label:k(`Close`,`إغلاق`)},{label:`${k(`Generate 3 proposals`,`توليد ٣ مقترحات`)}`,kind:`btn-ghost`,onClick:async t=>{let a=t.querySelector(`#ai-out`),s=t.querySelector(`#ai-idea`).value.trim();if(!s)return m(k(`Describe the song first`,`صِف الأغنية أولاً`),`err`),!0;i?.abort(),i=new AbortController,a.innerHTML=`<div class="row ai-wait"><span class="spinner"></span><span class="muted">${k(`Architecting 3 calibrated proposals with Gemini…`,`جارٍ هندسة ٣ مقترحات معايرة عبر Gemini…`)}</span></div>`;try{n=await _e({idea:s,route:e.route,voiceAttached:e.voiceAttached,instrumental:e.instrumental,karaoke:e.karaoke,signal:i.signal});let o=Array.isArray(n.proposals)&&n.proposals.length?n.proposals:[{title:`Proposal 1`,style:n.style,exclude:n.exclude}];r=0;let c=()=>{a.innerHTML=`
              <div class="stack-sm">
                ${o.map((t,n)=>{let i=ce(t.style,t.exclude,de(e));return`<button type="button" class="pal-tile ${r===n?`on`:``}" data-ai-prop="${n}" id="ai-prop-${n}">
                    <span class="pal-tile-top"><strong>${b(t.title||`Proposal ${n+1}`)}</strong><span class="badge badge-green">${D(t.style.length)} chars · ${k(`Score`,`النتيجة`)} ${D(i.score)}</span></span>
                    <small class="mono" dir="ltr">${b(t.style)}</small>
                  </button>`}).join(``)}
              </div>
              ${n.rationale?`<p class="muted small">${b(n.rationale)}</p>`:``}`};c(),a.onclick=e=>{let t=e.target.closest(`[data-ai-prop]`);t&&(r=Number(t.dataset.aiProp),c())},t.querySelector(`#modal-action-2`)?.removeAttribute(`disabled`)}catch(e){if(e.name===`AbortError`)return!0;a.innerHTML=`<div class="finding lv-error"><span class="lv">${o(`x`)}</span><span>${b(e.message)}</span><span></span></div>`}return!0}},{label:k(`Apply selected`,`تطبيق المختار`),kind:`btn-primary`,onClick:()=>{if(!n)return!0;let e=Array.isArray(n.proposals)&&n.proposals.length?n.proposals:null,i=e?e[r]||e[0]:n;t({style:i.style,exclude:i.exclude||n.exclude,slots:r===0?n.slots:null})}}],onMount:e=>e.querySelector(`#modal-action-2`)?.setAttribute(`disabled`,``)}).addEventListener(`close`,()=>i?.abort(),{once:!0})}export{Te as render};