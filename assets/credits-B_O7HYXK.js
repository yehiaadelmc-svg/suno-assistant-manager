import{$ as e,B as t,F as n,G as r,L as i,O as a,P as o,V as s,W as c,_n as l,et as u,it as d,ln as f,lt as p,pn as m,q as h}from"./index-CzBRNmJx.js";var g={press:{en:`Press`,ar:`ضغطة`},"press-max":{en:`Max press`,ar:`ضغطة Max`},custom:{en:`Custom Model`,ar:`نموذج مخصص`},download:{en:`Download`,ar:`تنزيل`},other:{en:`Other`,ar:`أخرى`}};function _(_){let v=u();_.innerHTML=`
  <section class="view credits">
    <header class="page-head">
      <div><p class="eyebrow">${c(`Budget & schedule`,`الميزانية والجدولة`)}</p><h1>${c(`Credits`,`الأرصدة`)}</h1>
        <p class="lede">${c(`A local ledger of every press and download, so you always know what the next attempt costs and when to render.`,`سجل محلي لكل ضغطة وتنزيل لتعرف دائماً تكلفة المحاولة التالية ومتى تولّد.`)}</p></div>
    </header>

    <div class="credits-top">
      <section class="card gauge-card" aria-labelledby="cr-h">
        <div class="card-head"><h2 id="cr-h">${n(`credits`)}${c(`This cycle`,`هذه الدورة`)}</h2><span class="faint small" id="cr-cycle"></span></div>
        <div id="cr-gauges"></div>
      </section>
      <section class="card clock-card" aria-labelledby="clk-h">
        <div class="card-head"><h2 id="clk-h">${n(`clock`)}${c(`Render window`,`نافذة التوليد`)}</h2><span id="clk-badge"></span></div>
        <div id="clk-body"></div>
      </section>
    </div>

    <div class="credits-grid">
      <div class="stack">
        <section class="card" aria-labelledby="led-h">
          <div class="card-head"><div><h2 id="led-h">${n(`takes`)}${c(`Ledger`,`السجل`)}</h2><p class="card-sub">${c(`Presses logged from Takes are charged automatically.`,`الضغطات المسجلة من النسخ تُخصم تلقائياً.`)}</p></div></div>
          <div class="row quick-add">
            <button class="btn btn-sm" data-add="press" id="cr-add-press" type="button">${n(`plus`)}${c(`Press`,`ضغطة`)} <span class="faint mono">${f.press}</span></button>
            <button class="btn btn-sm" data-add="press-max" id="cr-add-max" type="button">${n(`plus`)}Max <span class="faint mono">${f.pressMax}</span></button>
            <button class="btn btn-sm" data-add="custom" id="cr-add-custom" type="button">${n(`plus`)}${c(`Custom Model`,`نموذج مخصص`)} <span class="faint mono">${f.customModel}</span></button>
            <button class="btn btn-sm" data-add="download" id="cr-add-dl" type="button">${n(`download`)}${c(`Download`,`تنزيل`)}</button>
          </div>
          <div class="table-wrap" id="cr-ledger"></div>
        </section>
      </div>
      <aside class="stack">
        <section class="card" aria-labelledby="plan-h">
          <div class="card-head"><h2 id="plan-h">${n(`settings`)}${c(`Plan`,`الخطة`)}</h2></div>
          <div class="stack">
            <div class="seg" id="cr-plan">${Object.entries(l).map(([e,t])=>`<button type="button" data-plan="${e}" id="cr-plan-${e}" class="${v.budget.plan===e?`on`:``}">${t.label}</button>`).join(``)}</div>
            <div class="grid-2">
              <div class="field"><label for="cr-credits">${c(`Monthly credits`,`الأرصدة الشهرية`)}</label><input class="input mono" type="number" min="0" id="cr-credits" value="${o(v.budget.credits)}" /></div>
              <div class="field"><label for="cr-downloads">${c(`Download cap`,`سقف التنزيل`)}</label><input class="input mono" type="number" min="0" id="cr-downloads" value="${o(v.budget.downloads)}" /></div>
            </div>
            <div class="field"><label for="cr-start">${c(`Cycle started`,`بداية الدورة`)}</label><input class="input mono" type="date" id="cr-start" value="${o(v.budget.cycleStart)}" /></div>
          </div>
        </section>
        <section class="card" aria-labelledby="calc-h">
          <div class="card-head"><h2 id="calc-h">${n(`dice`)}${c(`Attempt calculator`,`حاسبة المحاولات`)}</h2></div>
          <div class="stack">
            <div class="grid-2">
              <div class="field"><label for="calc-n">${c(`Presses`,`عدد الضغطات`)}</label><input class="input mono" type="number" min="1" max="500" id="calc-n" value="6" /></div>
              <div class="field"><span class="label">Max Mode</span><label class="switch"><input type="checkbox" id="calc-max" checked /><span class="track"></span>${c(`On`,`مفعّل`)}</label></div>
            </div>
            <div class="calc-out" id="calc-out"></div>
          </div>
        </section>
      </aside>
    </div>
  </section>`;let y=e=>_.querySelector(e),b=()=>{let e=h(),n=e.credits?Math.min(100,e.spent/e.credits*100):0,r=e.downloads?Math.min(100,e.usedDownloads/e.downloads*100):0,i=new Date(u().budget.cycleStart||Date.now()),a=Math.max(1,(Date.now()-i)/864e5),o=e.spent/a,l=o>0?Math.floor(e.creditsLeft/o):null,d=e=>e.toLocaleDateString(t(),{month:`short`,day:`numeric`}),p=new Date(i);p.setMonth(p.getMonth()+1),y(`#cr-cycle`).textContent=`${d(i)} → ${d(p)}`,y(`#cr-gauges`).innerHTML=`
      <div class="gauge">
        <div class="row-between"><span class="eyebrow">${c(`Credits left`,`الأرصدة المتبقية`)}</span><span class="faint small mono">${s(e.spent)} / ${s(e.credits)}</span></div>
        <b class="gauge-num">${s(e.creditsLeft)}</b>
        <div class="progress progress-lg ${n>85?`is-hot`:``}"><i style="width:${n}%"></i></div>
        <p class="faint small">${c(`≈ ${Math.floor(e.creditsLeft/f.press)} standard or ${Math.floor(e.creditsLeft/f.pressMax)} Max presses left`,`≈ ${s(Math.floor(e.creditsLeft/f.press))} ضغطة عادية أو ${s(Math.floor(e.creditsLeft/f.pressMax))} ضغطة Max متبقية`)}${l==null?``:` · ${c(`runway ~${l} days at your pace`,`تكفي ~${s(l)} يوماً بمعدلك`)}`}</p>
      </div>
      <div class="gauge">
        <div class="row-between"><span class="eyebrow">${c(`Downloads left`,`التنزيلات المتبقية`)}</span><span class="faint small mono">${s(e.usedDownloads)} / ${s(e.downloads)}</span></div>
        <b class="gauge-num">${s(e.downloadsLeft)}</b>
        <div class="progress progress-lg ${r>85?`is-hot`:``}"><i style="width:${r}%"></i></div>
        <p class="faint small">${c(`Studio 2.0 WAV/stem exports do not count against this cap.`,`تصدير WAV/الستيمات من Studio 2.0 لا يُحتسب من هذا السقف.`)}</p>
      </div>`},x=()=>{let r=h(),i=new Set(r.entries),a=u().ledger;y(`#cr-ledger`).innerHTML=a.length?`
      <table class="table ledger"><thead><tr><th>${c(`Date`,`التاريخ`)}</th><th>${c(`Item`,`البند`)}</th><th>${c(`Song`,`الأغنية`)}</th><th class="num-cell">${c(`Credits`,`أرصدة`)}</th><th></th></tr></thead><tbody>
      ${a.slice(0,200).map(r=>{let a=r.songId&&e(r.songId);return`<tr class="${i.has(r)?``:`is-old`}"><td class="mono small">${new Date(r.date).toLocaleDateString(t(),{month:`short`,day:`numeric`})}</td>
          <td>${o(c(g[r.kind]?.en||r.kind,g[r.kind]?.ar))}</td>
          <td dir="auto">${a?`<a class="link" href="#/song/${o(a.id)}/takes">${o(a.title)}</a>`:`<span class="faint">${o(r.note||`—`)}</span>`}</td>
          <td class="mono num-cell">${r.kind===`download`?`—`:s(r.credits||0)}</td>
          <td><button class="icon-btn" data-del="${o(r.id)}" type="button" id="cr-del-${o(r.id)}" title="${c(`Remove`,`إزالة`)}">${n(`x`)}</button></td></tr>`}).join(``)}</tbody></table>`:`<div class="empty">${n(`credits`)}<p>${c(`Nothing logged this cycle yet.`,`لا شيء مسجل في هذه الدورة بعد.`)}</p></div>`},S=()=>{let e=Math.max(1,Number(y(`#calc-n`).value)||1),t=e*(y(`#calc-max`).checked?f.pressMax:f.press),n=h().creditsLeft,r=n?Math.round(t/n*100):100;y(`#calc-out`).innerHTML=`<b class="mono">${s(t)}</b><span>${c(`credits`,`رصيد`)} · ${s(e*2)} ${c(`versions`,`نسخة`)}</span>
      <small class="${r>100?`red`:r>40?`yellow`:`faint`}">${r>100?c(`More than you have left this cycle`,`أكثر مما تبقى لديك في هذه الدورة`):c(`${r}% of what is left`,`${s(r)}٪ مما تبقى`)}</small>`},C=()=>{let e=y(`#clk-body`);if(!e)return;let n=new Date,r=a(n),i=t(),o=(e,t)=>e.toLocaleTimeString(i,{hour:`numeric`,minute:`2-digit`,...t?{timeZone:t}:{}}),l=n.getUTCHours()+n.getUTCMinutes()/60,u=Math.round(((r.active?r.end:r.start)-n)/6e4),d=Math.floor(u/60),f=u%60;y(`#clk-badge`).innerHTML=r.active?`<span class="badge badge-green">${c(`Open now`,`مفتوحة الآن`)}</span>`:`<span class="badge">${c(`Closed`,`مغلقة`)}</span>`,e.innerHTML=`
      <div class="clock-zones">
        <div><span class="eyebrow">${c(`You`,`أنت`)}</span><b class="mono">${o(n)}</b></div>
        <div><span class="eyebrow">UTC</span><b class="mono">${o(n,`UTC`)}</b></div>
        <div><span class="eyebrow">${c(`Kuwait`,`الكويت`)}</span><b class="mono">${o(n,`Asia/Kuwait`)}</b></div>
      </div>
      <div class="day-bar" dir="ltr" aria-hidden="true"><span class="day-band" style="left:${m.start/24*100}%;width:${(m.end-m.start)/24*100}%"></span><span class="day-now" style="left:${l/24*100}%"></span></div>
      <div class="day-labels mono" dir="ltr"><span>00</span><span>06</span><span>12</span><span>18</span><span>24 UTC</span></div>
      <p class="muted small">${r.active?c(`Closes in ${d}h ${f}m (${o(r.end)} your time). Render the master now.`,`تُغلق خلال ${s(d)} س ${s(f)} د (${o(r.end)} بتوقيتك). ولّد الماستر الآن.`):c(`Opens in ${d}h ${f}m — ${o(r.start)}–${o(r.end)} your time.`,`تفتح خلال ${s(d)} س ${s(f)} د — ${o(r.start)}–${o(r.end)} بتوقيتك.`)}</p>`},w=()=>{b(),x(),S()};y(`.quick-add`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-add]`);if(!t)return;let n=t.dataset.add,a=n===`press`?f.press:n===`press-max`?f.pressMax:n===`custom`?f.customModel:0;r({kind:n,credits:a,note:c(`Manual entry`,`إدخال يدوي`)}),i(c(`Logged`,`تم التسجيل`)),w()}),y(`#cr-ledger`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-del]`);t&&(d(t.dataset.del),w())}),y(`#cr-plan`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-plan]`);if(!t)return;let n=l[t.dataset.plan];p(e=>{e.budget={...e.budget,plan:t.dataset.plan,credits:n.credits,downloads:n.downloads}},`budget`),_.querySelectorAll(`#cr-plan button`).forEach(e=>e.classList.toggle(`on`,e===t)),y(`#cr-credits`).value=n.credits,y(`#cr-downloads`).value=n.downloads,w()}),y(`#cr-credits`).addEventListener(`input`,e=>{p(t=>{t.budget={...t.budget,credits:Math.max(0,Number(e.target.value)||0)}},`budget`),w()}),y(`#cr-downloads`).addEventListener(`input`,e=>{p(t=>{t.budget={...t.budget,downloads:Math.max(0,Number(e.target.value)||0)}},`budget`),w()}),y(`#cr-start`).addEventListener(`change`,e=>{p(t=>{t.budget={...t.budget,cycleStart:e.target.value}},`budget`),w()}),y(`#calc-n`).addEventListener(`input`,S),y(`#calc-max`).addEventListener(`change`,S),w(),C();let T=setInterval(C,3e4);return()=>clearInterval(T)}export{_ as render};