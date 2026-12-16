import{E as e,H as t,It as n,L as r,M as i,Mt as a,Ot as o,P as s,R as c,V as l,W as u,X as d,Z as f,j as p,ot as m,tt as h}from"./index-WiVp3dQv.js";var g={press:{en:`Press`,ar:`ضغطة`},"press-max":{en:`Max press`,ar:`ضغطة Max`},custom:{en:`Custom Model`,ar:`نموذج مخصص`},download:{en:`Download`,ar:`تنزيل`},other:{en:`Other`,ar:`أخرى`}};function _(_){let v=f();_.innerHTML=`
  <section class="view credits">
    <header class="page-head">
      <div><p class="eyebrow">${l(`Budget & schedule`,`الميزانية والجدولة`)}</p><h1>${l(`Credits`,`الأرصدة`)}</h1>
        <p class="lede">${l(`A local ledger of every press and download, so you always know what the next attempt costs and when to render.`,`سجل محلي لكل ضغطة وتنزيل لتعرف دائماً تكلفة المحاولة التالية ومتى تولّد.`)}</p></div>
    </header>

    <div class="credits-top">
      <section class="card gauge-card" aria-labelledby="cr-h">
        <div class="card-head"><h2 id="cr-h">${i(`credits`)}${l(`This cycle`,`هذه الدورة`)}</h2><span class="faint small" id="cr-cycle"></span></div>
        <div id="cr-gauges"></div>
      </section>
      <section class="card clock-card" aria-labelledby="clk-h">
        <div class="card-head"><h2 id="clk-h">${i(`clock`)}${l(`Render window`,`نافذة التوليد`)}</h2><span id="clk-badge"></span></div>
        <div id="clk-body"></div>
      </section>
    </div>

    <div class="credits-grid">
      <div class="stack">
        <section class="card" aria-labelledby="led-h">
          <div class="card-head"><div><h2 id="led-h">${i(`takes`)}${l(`Ledger`,`السجل`)}</h2><p class="card-sub">${l(`Presses logged from Takes are charged automatically.`,`الضغطات المسجلة من النسخ تُخصم تلقائياً.`)}</p></div></div>
          <div class="row quick-add">
            <button class="btn btn-sm" data-add="press" id="cr-add-press" type="button">${i(`plus`)}${l(`Press`,`ضغطة`)} <span class="faint mono">${o.press}</span></button>
            <button class="btn btn-sm" data-add="press-max" id="cr-add-max" type="button">${i(`plus`)}Max <span class="faint mono">${o.pressMax}</span></button>
            <button class="btn btn-sm" data-add="custom" id="cr-add-custom" type="button">${i(`plus`)}${l(`Custom Model`,`نموذج مخصص`)} <span class="faint mono">${o.customModel}</span></button>
            <button class="btn btn-sm" data-add="download" id="cr-add-dl" type="button">${i(`download`)}${l(`Download`,`تنزيل`)}</button>
          </div>
          <div class="table-wrap" id="cr-ledger"></div>
        </section>
      </div>
      <aside class="stack">
        <section class="card" aria-labelledby="plan-h">
          <div class="card-head"><h2 id="plan-h">${i(`settings`)}${l(`Plan`,`الخطة`)}</h2></div>
          <div class="stack">
            <div class="seg" id="cr-plan">${Object.entries(n).map(([e,t])=>`<button type="button" data-plan="${e}" id="cr-plan-${e}" class="${v.budget.plan===e?`on`:``}">${t.label}</button>`).join(``)}</div>
            <div class="grid-2">
              <div class="field"><label for="cr-credits">${l(`Monthly credits`,`الأرصدة الشهرية`)}</label><input class="input mono" type="number" min="0" id="cr-credits" value="${p(v.budget.credits)}" /></div>
              <div class="field"><label for="cr-downloads">${l(`Download cap`,`سقف التنزيل`)}</label><input class="input mono" type="number" min="0" id="cr-downloads" value="${p(v.budget.downloads)}" /></div>
            </div>
            <div class="field"><label for="cr-start">${l(`Cycle started`,`بداية الدورة`)}</label><input class="input mono" type="date" id="cr-start" value="${p(v.budget.cycleStart)}" /></div>
          </div>
        </section>
        <section class="card" aria-labelledby="calc-h">
          <div class="card-head"><h2 id="calc-h">${i(`dice`)}${l(`Attempt calculator`,`حاسبة المحاولات`)}</h2></div>
          <div class="stack">
            <div class="grid-2">
              <div class="field"><label for="calc-n">${l(`Presses`,`عدد الضغطات`)}</label><input class="input mono" type="number" min="1" max="500" id="calc-n" value="6" /></div>
              <div class="field"><span class="label">Max Mode</span><label class="switch"><input type="checkbox" id="calc-max" checked /><span class="track"></span>${l(`On`,`مفعّل`)}</label></div>
            </div>
            <div class="calc-out" id="calc-out"></div>
          </div>
        </section>
      </aside>
    </div>
  </section>`;let y=e=>_.querySelector(e),b=()=>{let e=u(),t=e.credits?Math.min(100,e.spent/e.credits*100):0,n=e.downloads?Math.min(100,e.usedDownloads/e.downloads*100):0,i=new Date(f().budget.cycleStart||Date.now()),a=Math.max(1,(Date.now()-i)/864e5),s=e.spent/a,d=s>0?Math.floor(e.creditsLeft/s):null,p=e=>e.toLocaleDateString(r(),{month:`short`,day:`numeric`}),m=new Date(i);m.setMonth(m.getMonth()+1),y(`#cr-cycle`).textContent=`${p(i)} → ${p(m)}`,y(`#cr-gauges`).innerHTML=`
      <div class="gauge">
        <div class="row-between"><span class="eyebrow">${l(`Credits left`,`الأرصدة المتبقية`)}</span><span class="faint small mono">${c(e.spent)} / ${c(e.credits)}</span></div>
        <b class="gauge-num">${c(e.creditsLeft)}</b>
        <div class="progress progress-lg ${t>85?`is-hot`:``}"><i style="width:${t}%"></i></div>
        <p class="faint small">${l(`≈ ${Math.floor(e.creditsLeft/o.press)} standard or ${Math.floor(e.creditsLeft/o.pressMax)} Max presses left`,`≈ ${c(Math.floor(e.creditsLeft/o.press))} ضغطة عادية أو ${c(Math.floor(e.creditsLeft/o.pressMax))} ضغطة Max متبقية`)}${d==null?``:` · ${l(`runway ~${d} days at your pace`,`تكفي ~${c(d)} يوماً بمعدلك`)}`}</p>
      </div>
      <div class="gauge">
        <div class="row-between"><span class="eyebrow">${l(`Downloads left`,`التنزيلات المتبقية`)}</span><span class="faint small mono">${c(e.usedDownloads)} / ${c(e.downloads)}</span></div>
        <b class="gauge-num">${c(e.downloadsLeft)}</b>
        <div class="progress progress-lg ${n>85?`is-hot`:``}"><i style="width:${n}%"></i></div>
        <p class="faint small">${l(`Studio 2.0 WAV/stem exports do not count against this cap.`,`تصدير WAV/الستيمات من Studio 2.0 لا يُحتسب من هذا السقف.`)}</p>
      </div>`},x=()=>{let e=u(),t=new Set(e.entries),n=f().ledger;y(`#cr-ledger`).innerHTML=n.length?`
      <table class="table ledger"><thead><tr><th>${l(`Date`,`التاريخ`)}</th><th>${l(`Item`,`البند`)}</th><th>${l(`Song`,`الأغنية`)}</th><th class="num-cell">${l(`Credits`,`أرصدة`)}</th><th></th></tr></thead><tbody>
      ${n.slice(0,200).map(e=>{let n=e.songId&&d(e.songId);return`<tr class="${t.has(e)?``:`is-old`}"><td class="mono small">${new Date(e.date).toLocaleDateString(r(),{month:`short`,day:`numeric`})}</td>
          <td>${p(l(g[e.kind]?.en||e.kind,g[e.kind]?.ar))}</td>
          <td dir="auto">${n?`<a class="link" href="#/song/${p(n.id)}/takes">${p(n.title)}</a>`:`<span class="faint">${p(e.note||`—`)}</span>`}</td>
          <td class="mono num-cell">${e.kind===`download`?`—`:c(e.credits||0)}</td>
          <td><button class="icon-btn" data-del="${p(e.id)}" type="button" id="cr-del-${p(e.id)}" title="${l(`Remove`,`إزالة`)}">${i(`x`)}</button></td></tr>`}).join(``)}</tbody></table>`:`<div class="empty">${i(`credits`)}<p>${l(`Nothing logged this cycle yet.`,`لا شيء مسجل في هذه الدورة بعد.`)}</p></div>`},S=()=>{let e=Math.max(1,Number(y(`#calc-n`).value)||1),t=e*(y(`#calc-max`).checked?o.pressMax:o.press),n=u().creditsLeft,r=n?Math.round(t/n*100):100;y(`#calc-out`).innerHTML=`<b class="mono">${c(t)}</b><span>${l(`credits`,`رصيد`)} · ${c(e*2)} ${l(`versions`,`نسخة`)}</span>
      <small class="${r>100?`red`:r>40?`yellow`:`faint`}">${r>100?l(`More than you have left this cycle`,`أكثر مما تبقى لديك في هذه الدورة`):l(`${r}% of what is left`,`${c(r)}٪ مما تبقى`)}</small>`},C=()=>{let t=y(`#clk-body`);if(!t)return;let n=new Date,i=e(n),o=r(),s=(e,t)=>e.toLocaleTimeString(o,{hour:`numeric`,minute:`2-digit`,...t?{timeZone:t}:{}}),u=n.getUTCHours()+n.getUTCMinutes()/60,d=Math.round(((i.active?i.end:i.start)-n)/6e4),f=Math.floor(d/60),p=d%60;y(`#clk-badge`).innerHTML=i.active?`<span class="badge badge-green">${l(`Open now`,`مفتوحة الآن`)}</span>`:`<span class="badge">${l(`Closed`,`مغلقة`)}</span>`,t.innerHTML=`
      <div class="clock-zones">
        <div><span class="eyebrow">${l(`You`,`أنت`)}</span><b class="mono">${s(n)}</b></div>
        <div><span class="eyebrow">UTC</span><b class="mono">${s(n,`UTC`)}</b></div>
        <div><span class="eyebrow">${l(`Kuwait`,`الكويت`)}</span><b class="mono">${s(n,`Asia/Kuwait`)}</b></div>
      </div>
      <div class="day-bar" dir="ltr" aria-hidden="true"><span class="day-band" style="left:${a.start/24*100}%;width:${(a.end-a.start)/24*100}%"></span><span class="day-now" style="left:${u/24*100}%"></span></div>
      <div class="day-labels mono" dir="ltr"><span>00</span><span>06</span><span>12</span><span>18</span><span>24 UTC</span></div>
      <p class="muted small">${i.active?l(`Closes in ${f}h ${p}m (${s(i.end)} your time). Render the master now.`,`تُغلق خلال ${c(f)} س ${c(p)} د (${s(i.end)} بتوقيتك). ولّد الماستر الآن.`):l(`Opens in ${f}h ${p}m — ${s(i.start)}–${s(i.end)} your time.`,`تفتح خلال ${c(f)} س ${c(p)} د — ${s(i.start)}–${s(i.end)} بتوقيتك.`)}</p>`},w=()=>{b(),x(),S()};y(`.quick-add`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-add]`);if(!n)return;let r=n.dataset.add,i=r===`press`?o.press:r===`press-max`?o.pressMax:r===`custom`?o.customModel:0;t({kind:r,credits:i,note:l(`Manual entry`,`إدخال يدوي`)}),s(l(`Logged`,`تم التسجيل`)),w()}),y(`#cr-ledger`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-del]`);t&&(h(t.dataset.del),w())}),y(`#cr-plan`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-plan]`);if(!t)return;let r=n[t.dataset.plan];m(e=>{e.budget={...e.budget,plan:t.dataset.plan,credits:r.credits,downloads:r.downloads}},`budget`),_.querySelectorAll(`#cr-plan button`).forEach(e=>e.classList.toggle(`on`,e===t)),y(`#cr-credits`).value=r.credits,y(`#cr-downloads`).value=r.downloads,w()}),y(`#cr-credits`).addEventListener(`input`,e=>{m(t=>{t.budget={...t.budget,credits:Math.max(0,Number(e.target.value)||0)}},`budget`),w()}),y(`#cr-downloads`).addEventListener(`input`,e=>{m(t=>{t.budget={...t.budget,downloads:Math.max(0,Number(e.target.value)||0)}},`budget`),w()}),y(`#cr-start`).addEventListener(`change`,e=>{m(t=>{t.budget={...t.budget,cycleStart:e.target.value}},`budget`),w()}),y(`#calc-n`).addEventListener(`input`,S),y(`#calc-max`).addEventListener(`change`,S),w(),C();let T=setInterval(C,3e4);return()=>clearInterval(T)}export{_ as render};