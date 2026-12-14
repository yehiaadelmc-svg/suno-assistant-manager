import { getState, update, budgetSummary, addLedger, removeLedger, getSong } from '../store.js';
import { t, num, locale } from '../i18n.js';
import { esc, icon, toast } from '../ui.js';
import { PLANS, COSTS, LOW_LOAD_UTC } from '../engine/knowledge.js';
import { nextLowLoad } from '../engine/advisor.js';

const KINDS = {
  press: { en: 'Press', ar: 'ضغطة' },
  'press-max': { en: 'Max press', ar: 'ضغطة Max' },
  custom: { en: 'Custom Model', ar: 'نموذج مخصص' },
  download: { en: 'Download', ar: 'تنزيل' },
  other: { en: 'Other', ar: 'أخرى' },
};

export function render(root) {
  const st = getState();
  root.innerHTML = `
  <section class="view credits">
    <header class="page-head">
      <div><p class="eyebrow">${t('Budget & schedule', 'الميزانية والجدولة')}</p><h1>${t('Credits', 'الأرصدة')}</h1>
        <p class="lede">${t('A local ledger of every press and download, so you always know what the next attempt costs and when to render.', 'سجل محلي لكل ضغطة وتنزيل لتعرف دائماً تكلفة المحاولة التالية ومتى تولّد.')}</p></div>
    </header>

    <div class="credits-top">
      <section class="card gauge-card" aria-labelledby="cr-h">
        <div class="card-head"><h2 id="cr-h">${icon('credits')}${t('This cycle', 'هذه الدورة')}</h2><span class="faint small" id="cr-cycle"></span></div>
        <div id="cr-gauges"></div>
      </section>
      <section class="card clock-card" aria-labelledby="clk-h">
        <div class="card-head"><h2 id="clk-h">${icon('clock')}${t('Render window', 'نافذة التوليد')}</h2><span id="clk-badge"></span></div>
        <div id="clk-body"></div>
      </section>
    </div>

    <div class="credits-grid">
      <div class="stack">
        <section class="card" aria-labelledby="led-h">
          <div class="card-head"><div><h2 id="led-h">${icon('takes')}${t('Ledger', 'السجل')}</h2><p class="card-sub">${t('Presses logged from Takes are charged automatically.', 'الضغطات المسجلة من النسخ تُخصم تلقائياً.')}</p></div></div>
          <div class="row quick-add">
            <button class="btn btn-sm" data-add="press" id="cr-add-press" type="button">${icon('plus')}${t('Press', 'ضغطة')} <span class="faint mono">${COSTS.press}</span></button>
            <button class="btn btn-sm" data-add="press-max" id="cr-add-max" type="button">${icon('plus')}Max <span class="faint mono">${COSTS.pressMax}</span></button>
            <button class="btn btn-sm" data-add="custom" id="cr-add-custom" type="button">${icon('plus')}${t('Custom Model', 'نموذج مخصص')} <span class="faint mono">${COSTS.customModel}</span></button>
            <button class="btn btn-sm" data-add="download" id="cr-add-dl" type="button">${icon('download')}${t('Download', 'تنزيل')}</button>
          </div>
          <div class="table-wrap" id="cr-ledger"></div>
        </section>
      </div>
      <aside class="stack">
        <section class="card" aria-labelledby="plan-h">
          <div class="card-head"><h2 id="plan-h">${icon('settings')}${t('Plan', 'الخطة')}</h2></div>
          <div class="stack">
            <div class="seg" id="cr-plan">${Object.entries(PLANS).map(([id, p]) => `<button type="button" data-plan="${id}" id="cr-plan-${id}" class="${st.budget.plan === id ? 'on' : ''}">${p.label}</button>`).join('')}</div>
            <div class="grid-2">
              <div class="field"><label for="cr-credits">${t('Monthly credits', 'الأرصدة الشهرية')}</label><input class="input mono" type="number" min="0" id="cr-credits" value="${esc(st.budget.credits)}" /></div>
              <div class="field"><label for="cr-downloads">${t('Download cap', 'سقف التنزيل')}</label><input class="input mono" type="number" min="0" id="cr-downloads" value="${esc(st.budget.downloads)}" /></div>
            </div>
            <div class="field"><label for="cr-start">${t('Cycle started', 'بداية الدورة')}</label><input class="input mono" type="date" id="cr-start" value="${esc(st.budget.cycleStart)}" /></div>
          </div>
        </section>
        <section class="card" aria-labelledby="calc-h">
          <div class="card-head"><h2 id="calc-h">${icon('dice')}${t('Attempt calculator', 'حاسبة المحاولات')}</h2></div>
          <div class="stack">
            <div class="grid-2">
              <div class="field"><label for="calc-n">${t('Presses', 'عدد الضغطات')}</label><input class="input mono" type="number" min="1" max="500" id="calc-n" value="6" /></div>
              <div class="field"><span class="label">Max Mode</span><label class="switch"><input type="checkbox" id="calc-max" checked /><span class="track"></span>${t('On', 'مفعّل')}</label></div>
            </div>
            <div class="calc-out" id="calc-out"></div>
          </div>
        </section>
      </aside>
    </div>
  </section>`;

  const q = (s) => root.querySelector(s);

  const drawGauges = () => {
    const b = budgetSummary();
    const pc = b.credits ? Math.min(100, (b.spent / b.credits) * 100) : 0;
    const pd = b.downloads ? Math.min(100, (b.usedDownloads / b.downloads) * 100) : 0;
    const start = new Date(getState().budget.cycleStart || Date.now());
    const days = Math.max(1, (Date.now() - start) / 86400000);
    const perDay = b.spent / days;
    const runway = perDay > 0 ? Math.floor(b.creditsLeft / perDay) : null;
    const fmtD = (d) => d.toLocaleDateString(locale(), { month: 'short', day: 'numeric' });
    const renew = new Date(start); renew.setMonth(renew.getMonth() + 1);
    q('#cr-cycle').textContent = `${fmtD(start)} → ${fmtD(renew)}`;
    q('#cr-gauges').innerHTML = `
      <div class="gauge">
        <div class="row-between"><span class="eyebrow">${t('Credits left', 'الأرصدة المتبقية')}</span><span class="faint small mono">${num(b.spent)} / ${num(b.credits)}</span></div>
        <b class="gauge-num">${num(b.creditsLeft)}</b>
        <div class="progress progress-lg ${pc > 85 ? 'is-hot' : ''}"><i style="width:${pc}%"></i></div>
        <p class="faint small">${t(`≈ ${Math.floor(b.creditsLeft / COSTS.press)} standard or ${Math.floor(b.creditsLeft / COSTS.pressMax)} Max presses left`, `≈ ${num(Math.floor(b.creditsLeft / COSTS.press))} ضغطة عادية أو ${num(Math.floor(b.creditsLeft / COSTS.pressMax))} ضغطة Max متبقية`)}${runway != null ? ` · ${t(`runway ~${runway} days at your pace`, `تكفي ~${num(runway)} يوماً بمعدلك`)}` : ''}</p>
      </div>
      <div class="gauge">
        <div class="row-between"><span class="eyebrow">${t('Downloads left', 'التنزيلات المتبقية')}</span><span class="faint small mono">${num(b.usedDownloads)} / ${num(b.downloads)}</span></div>
        <b class="gauge-num">${num(b.downloadsLeft)}</b>
        <div class="progress progress-lg ${pd > 85 ? 'is-hot' : ''}"><i style="width:${pd}%"></i></div>
        <p class="faint small">${t('Studio 2.0 WAV/stem exports do not count against this cap.', 'تصدير WAV/الستيمات من Studio 2.0 لا يُحتسب من هذا السقف.')}</p>
      </div>`;
  };

  const drawLedger = () => {
    const b = budgetSummary();
    const cycleSet = new Set(b.entries);
    const all = getState().ledger;
    q('#cr-ledger').innerHTML = all.length ? `
      <table class="table ledger"><thead><tr><th>${t('Date', 'التاريخ')}</th><th>${t('Item', 'البند')}</th><th>${t('Song', 'الأغنية')}</th><th class="num-cell">${t('Credits', 'أرصدة')}</th><th></th></tr></thead><tbody>
      ${all.slice(0, 200).map((l) => {
        const song = l.songId && getSong(l.songId);
        const inCycle = cycleSet.has(l);
        return `<tr class="${inCycle ? '' : 'is-old'}"><td class="mono small">${new Date(l.date).toLocaleDateString(locale(), { month: 'short', day: 'numeric' })}</td>
          <td>${esc(t(KINDS[l.kind]?.en || l.kind, KINDS[l.kind]?.ar))}</td>
          <td dir="auto">${song ? `<a class="link" href="#/song/${esc(song.id)}/takes">${esc(song.title)}</a>` : `<span class="faint">${esc(l.note || '—')}</span>`}</td>
          <td class="mono num-cell">${l.kind === 'download' ? '—' : num(l.credits || 0)}</td>
          <td><button class="icon-btn" data-del="${esc(l.id)}" type="button" id="cr-del-${esc(l.id)}" title="${t('Remove', 'إزالة')}">${icon('x')}</button></td></tr>`;
      }).join('')}</tbody></table>`
      : `<div class="empty">${icon('credits')}<p>${t('Nothing logged this cycle yet.', 'لا شيء مسجل في هذه الدورة بعد.')}</p></div>`;
  };

  const drawCalc = () => {
    const n = Math.max(1, Number(q('#calc-n').value) || 1);
    const max = q('#calc-max').checked;
    const cost = n * (max ? COSTS.pressMax : COSTS.press);
    const left = budgetSummary().creditsLeft;
    const pct = left ? Math.round((cost / left) * 100) : 100;
    q('#calc-out').innerHTML = `<b class="mono">${num(cost)}</b><span>${t('credits', 'رصيد')} · ${num(n * 2)} ${t('versions', 'نسخة')}</span>
      <small class="${pct > 100 ? 'red' : pct > 40 ? 'yellow' : 'faint'}">${pct > 100 ? t('More than you have left this cycle', 'أكثر مما تبقى لديك في هذه الدورة') : t(`${pct}% of what is left`, `${num(pct)}٪ مما تبقى`)}</small>`;
  };

  const drawClock = () => {
    const el = q('#clk-body');
    if (!el) return;
    const now = new Date();
    const w = nextLowLoad(now);
    const loc = locale();
    const fmt = (d, tz) => d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit', ...(tz ? { timeZone: tz } : {}) });
    const utcH = now.getUTCHours() + now.getUTCMinutes() / 60;
    const mins = Math.round(((w.active ? w.end : w.start) - now) / 60000);
    const hh = Math.floor(mins / 60); const mm = mins % 60;
    q('#clk-badge').innerHTML = w.active ? `<span class="badge badge-green">${t('Open now', 'مفتوحة الآن')}</span>` : `<span class="badge">${t('Closed', 'مغلقة')}</span>`;
    el.innerHTML = `
      <div class="clock-zones">
        <div><span class="eyebrow">${t('You', 'أنت')}</span><b class="mono">${fmt(now)}</b></div>
        <div><span class="eyebrow">UTC</span><b class="mono">${fmt(now, 'UTC')}</b></div>
        <div><span class="eyebrow">${t('Kuwait', 'الكويت')}</span><b class="mono">${fmt(now, 'Asia/Kuwait')}</b></div>
      </div>
      <div class="day-bar" dir="ltr" aria-hidden="true"><span class="day-band" style="left:${(LOW_LOAD_UTC.start / 24) * 100}%;width:${((LOW_LOAD_UTC.end - LOW_LOAD_UTC.start) / 24) * 100}%"></span><span class="day-now" style="left:${(utcH / 24) * 100}%"></span></div>
      <div class="day-labels mono" dir="ltr"><span>00</span><span>06</span><span>12</span><span>18</span><span>24 UTC</span></div>
      <p class="muted small">${w.active ? t(`Closes in ${hh}h ${mm}m (${fmt(w.end)} your time). Render the master now.`, `تُغلق خلال ${num(hh)} س ${num(mm)} د (${fmt(w.end)} بتوقيتك). ولّد الماستر الآن.`) : t(`Opens in ${hh}h ${mm}m — ${fmt(w.start)}–${fmt(w.end)} your time.`, `تفتح خلال ${num(hh)} س ${num(mm)} د — ${fmt(w.start)}–${fmt(w.end)} بتوقيتك.`)}</p>`;
  };

  const redraw = () => { drawGauges(); drawLedger(); drawCalc(); };

  q('.quick-add').addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const k = b.dataset.add;
    const credits = k === 'press' ? COSTS.press : k === 'press-max' ? COSTS.pressMax : k === 'custom' ? COSTS.customModel : 0;
    addLedger({ kind: k, credits, note: t('Manual entry', 'إدخال يدوي') });
    toast(t('Logged', 'تم التسجيل'));
    redraw();
  });
  q('#cr-ledger').addEventListener('click', (e) => {
    const b = e.target.closest('[data-del]');
    if (!b) return;
    removeLedger(b.dataset.del);
    redraw();
  });
  q('#cr-plan').addEventListener('click', (e) => {
    const b = e.target.closest('[data-plan]');
    if (!b) return;
    const p = PLANS[b.dataset.plan];
    update((s) => { s.budget = { ...s.budget, plan: b.dataset.plan, credits: p.credits, downloads: p.downloads }; }, 'budget');
    root.querySelectorAll('#cr-plan button').forEach((x) => x.classList.toggle('on', x === b));
    q('#cr-credits').value = p.credits; q('#cr-downloads').value = p.downloads;
    redraw();
  });
  q('#cr-credits').addEventListener('input', (e) => { update((s) => { s.budget = { ...s.budget, credits: Math.max(0, Number(e.target.value) || 0) }; }, 'budget'); redraw(); });
  q('#cr-downloads').addEventListener('input', (e) => { update((s) => { s.budget = { ...s.budget, downloads: Math.max(0, Number(e.target.value) || 0) }; }, 'budget'); redraw(); });
  q('#cr-start').addEventListener('change', (e) => { update((s) => { s.budget = { ...s.budget, cycleStart: e.target.value }; }, 'budget'); redraw(); });
  q('#calc-n').addEventListener('input', drawCalc);
  q('#calc-max').addEventListener('change', drawCalc);

  redraw();
  drawClock();
  const timer = setInterval(drawClock, 30000);
  return () => clearInterval(timer);
}
