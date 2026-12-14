import { getState, addVersion, patchVersion, deleteVersion, addLedger } from '../../store.js';
import { t, L, num, relTime, locale } from '../../i18n.js';
import { esc, icon, openModal, toast, confirmDialog, debounce } from '../../ui.js';
import { SYMPTOMS, MODELS, COSTS } from '../../engine/knowledge.js';

const VERDICTS = [
  { id: 'pending', en: 'Pending', ar: 'قيد التقييم' },
  { id: 'keep', en: 'Keep', ar: 'اعتماد' },
  { id: 'fix', en: 'Fix', ar: 'إصلاح' },
  { id: 'discard', en: 'Discard', ar: 'استبعاد' },
];
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

export function render(root, song, ctx) {
  root.innerHTML = `
  <div class="takes-layout">
    <section class="card takes-summary" aria-labelledby="tk-h">
      <div class="card-head"><div><h2 id="tk-h">${icon('takes')}${t('Takes', 'النسخ')}</h2><p class="card-sub">${t('Every press returns two versions. Log both, judge them by ear, and let the playbook tell you the first move.', 'كل ضغطة تُرجع نسختين. سجّلهما وقيّمهما بالأذن، ودع دليل الإصلاح يحدد أول خطوة.')}</p></div>
        <button class="btn btn-primary" id="tk-log" type="button">${icon('plus')}${t('Log a press', 'سجّل ضغطة')}</button></div>
      <dl class="tk-stats" id="tk-stats"></dl>
    </section>
    <div id="tk-list" class="take-list"></div>
  </div>`;

  const list = root.querySelector('#tk-list');

  const drawStats = () => {
    const spent = getState().ledger.filter((l) => l.songId === song.id && l.kind !== 'download').reduce((n, l) => n + (l.credits || 0), 0);
    const dls = getState().ledger.filter((l) => l.songId === song.id && l.kind === 'download').length;
    const kept = song.versions.filter((v) => v.verdict === 'keep').length;
    const rated = song.versions.filter((v) => v.rating);
    const avg = rated.length ? rated.reduce((n, v) => n + v.rating, 0) / rated.length : 0;
    root.querySelector('#tk-stats').innerHTML = `
      <div><dt>${t('Takes', 'النسخ')}</dt><dd>${num(song.versions.length)}</dd></div>
      <div><dt>${t('Kept', 'المعتمدة')}</dt><dd class="${kept ? 'green' : ''}">${num(kept)}</dd></div>
      <div><dt>${t('Avg rating', 'متوسط التقييم')}</dt><dd>${avg ? num(avg, { maximumFractionDigits: 1 }) : '—'}</dd></div>
      <div><dt>${t('Credits spent', 'الأرصدة المصروفة')}</dt><dd>${num(spent)}</dd></div>
      <div><dt>${t('Downloads', 'التنزيلات')}</dt><dd>${num(dls)}</dd></div>`;
  };

  const draw = () => {
    drawStats();
    ctx.refreshBadges();
    if (!song.versions.length) {
      list.innerHTML = `<div class="card empty">${icon('wave')}<h3>${t('No takes logged yet', 'لا توجد نسخ مسجلة بعد')}</h3><p class="muted">${t('After you press Create in Suno, log the press here. Paste the song link to jump back to it later.', 'بعد الضغط على Create في Suno سجّل الضغطة هنا. الصق رابط الأغنية للعودة إليها لاحقاً.')}</p></div>`;
      return;
    }
    list.innerHTML = song.versions.map((v) => {
      const sym = SYMPTOMS.find((x) => x.id === v.symptom);
      const snap = v.snapshot || {};
      return `<article class="card take verdict-${esc(v.verdict)}" data-v="${esc(v.id)}">
        <header class="take-head">
          <div class="take-id">
            <span class="take-letter">${esc((v.label || '?').slice(0, 2))}</span>
            <div><strong>${esc(v.label || t('Take', 'نسخة'))}</strong>
              <p class="faint small">${relTime(v.createdAt)} · ${new Date(v.createdAt).toLocaleString(locale(), { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</p></div>
          </div>
          <div class="row take-badges">
            <span class="badge">${esc(MODELS[v.model]?.name || v.model)}</span>
            ${v.maxMode ? '<span class="badge badge-amber">Max</span>' : ''}
            ${snap.styleInf != null ? `<span class="badge mono">S ${esc(snap.styleInf)}</span>` : ''}
            ${snap.weirdness != null ? `<span class="badge mono">W ${esc(snap.weirdness)}</span>` : ''}
            ${snap.audioInf != null ? `<span class="badge mono">A ${esc(snap.audioInf)}</span>` : ''}
            ${v.sunoId ? `<a class="btn btn-xs btn-ghost" href="https://suno.com/song/${esc(v.sunoId)}" target="_blank" rel="noopener" id="tk-open-${esc(v.id)}">${icon('external')}Suno</a>` : ''}
          </div>
        </header>
        <div class="take-controls">
          <div class="stars" role="radiogroup" aria-label="${t('Rating', 'التقييم')}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-rate="${n}" class="${v.rating >= n ? 'on' : ''}" aria-label="${n}" id="tk-rate-${esc(v.id)}-${n}">${icon('star')}</button>`).join('')}</div>
          <div class="seg seg-sm">${VERDICTS.map((x) => `<button type="button" data-verdict="${x.id}" class="${v.verdict === x.id ? 'on' : ''} vd-${x.id}" id="tk-vd-${esc(v.id)}-${x.id}">${t(x.en, x.ar)}</button>`).join('')}</div>
        </div>
        <div class="take-body">
          <div class="field"><label for="tk-sym-${esc(v.id)}">${t('What’s wrong? (diagnose)', 'ما المشكلة؟ (تشخيص)')}</label>
            <select class="select" id="tk-sym-${esc(v.id)}" data-symptom>
              <option value="">${t('— Nothing / not diagnosed —', '— لا شيء / بلا تشخيص —')}</option>
              ${SYMPTOMS.map((x) => `<option value="${x.id}" ${v.symptom === x.id ? 'selected' : ''}>${esc(L(x.title))}</option>`).join('')}
            </select></div>
          <div class="field"><label for="tk-notes-${esc(v.id)}">${t('Listening notes', 'ملاحظات الاستماع')}</label>
            <textarea class="textarea" rows="2" id="tk-notes-${esc(v.id)}" data-notes dir="auto" placeholder="${t('0:45 vocal drifts… chorus lands hard…', '0:45 الصوت ينجرف… اللازمة قوية…')}">${esc(v.notes || '')}</textarea></div>
        </div>
        ${sym ? `<div class="rx">
          <div class="rx-head">${icon(sym.icon)}<b>${t('First algorithmic move', 'أول خطوة خوارزمية')}</b></div>
          <ol>${L(sym.steps).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
          ${sym.settings.length ? `<div class="chips">${sym.settings.map((x) => `<span class="chip chip-static mono">${esc(x)}</span>`).join('')}</div>` : ''}
        </div>` : ''}
        <footer class="take-foot">
          <button class="btn btn-xs btn-ghost" data-act="dl" type="button" id="tk-dl-${esc(v.id)}">${icon('download')}${t('Log download', 'سجّل تنزيلاً')}</button>
          <button class="btn btn-xs btn-ghost" data-act="id" type="button" id="tk-link-${esc(v.id)}">${icon('edit')}${v.sunoId ? t('Edit link', 'عدّل الرابط') : t('Add Suno link', 'أضف رابط Suno')}</button>
          <span class="spacer"></span>
          <button class="icon-btn" data-act="del" type="button" id="tk-del-${esc(v.id)}" title="${t('Delete take', 'حذف النسخة')}">${icon('trash')}</button>
        </footer>
      </article>`;
    }).join('');
  };

  const saveNotes = debounce((vid, val) => patchVersion(song.id, vid, { notes: val }), 300);

  list.addEventListener('click', async (e) => {
    const card = e.target.closest('[data-v]');
    if (!card) return;
    const vid = card.dataset.v;
    const rate = e.target.closest('[data-rate]');
    if (rate) {
      const v = song.versions.find((x) => x.id === vid);
      const n = Number(rate.dataset.rate);
      patchVersion(song.id, vid, { rating: v.rating === n ? 0 : n });
      draw(); return;
    }
    const vd = e.target.closest('[data-verdict]');
    if (vd) {
      patchVersion(song.id, vid, { verdict: vd.dataset.verdict });
      if (vd.dataset.verdict === 'keep') toast(t('Marked as keeper — next: surgery or Studio 2.0 export', 'تم الاعتماد — التالي: الجراحة أو التصدير عبر Studio 2.0'));
      draw(); return;
    }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'dl') {
      addLedger({ kind: 'download', songId: song.id, versionId: vid, credits: 0, note: song.title });
      toast(t('Download logged against your monthly cap', 'تم تسجيل التنزيل ضمن الحد الشهري'));
      drawStats();
    }
    if (act.dataset.act === 'id') {
      const v = song.versions.find((x) => x.id === vid);
      openModal({
        title: t('Suno song link', 'رابط أغنية Suno'),
        body: `<div class="field"><label for="tk-id-input">${t('Paste the song URL or ID', 'الصق رابط الأغنية أو المعرّف')}</label><input class="input mono" id="tk-id-input" value="${esc(v.sunoId)}" placeholder="https://suno.com/song/…" autocomplete="off" /></div>`,
        actions: [{ label: t('Cancel', 'إلغاء') }, { label: t('Save', 'حفظ'), kind: 'btn-primary', onClick: (dlg) => {
          const raw = dlg.querySelector('#tk-id-input').value.trim();
          const id = raw.match(UUID)?.[0] || '';
          if (raw && !id) { toast(t('That does not look like a Suno song link', 'هذا لا يبدو رابط أغنية Suno'), 'err'); return true; }
          patchVersion(song.id, vid, { sunoId: id }); draw();
        } }],
        onMount: (dlg) => dlg.querySelector('#tk-id-input').focus(),
      });
    }
    if (act.dataset.act === 'del') {
      const ok = await confirmDialog(t('Delete this take?', 'حذف هذه النسخة؟'), t('Its ledger charge will also be removed.', 'ستُحذف تكلفتها من السجل أيضاً.'), t('Delete', 'حذف'));
      if (ok) { deleteVersion(song.id, vid); draw(); }
    }
  });
  list.addEventListener('change', (e) => {
    if (!e.target.matches('[data-symptom]')) return;
    const vid = e.target.closest('[data-v]').dataset.v;
    const patch = { symptom: e.target.value };
    const v = song.versions.find((x) => x.id === vid);
    if (e.target.value && v.verdict === 'pending') patch.verdict = 'fix';
    patchVersion(song.id, vid, patch);
    draw();
  });
  list.addEventListener('input', (e) => {
    if (!e.target.matches('[data-notes]')) return;
    saveNotes(e.target.closest('[data-v]').dataset.v, e.target.value);
  });

  root.querySelector('#tk-log').addEventListener('click', () => openLogModal(song, draw));
  draw();
}

function openLogModal(song, onDone) {
  const st = song.settings;
  const n = song.versions.length;
  const base = Math.floor(n / 2) + 1;
  openModal({
    title: t('Log a press', 'سجّل ضغطة'),
    body: `
      <p class="muted small">${t('Records the current Suno settings as a snapshot and charges the credit ledger.', 'يحفظ إعدادات Suno الحالية كلقطة ويخصم من سجل الأرصدة.')}</p>
      <div class="grid-2">
        <div class="field"><label for="lg-model">${t('Model', 'النموذج')}</label>
          <select class="select" id="lg-model">${Object.values(MODELS).map((m) => `<option value="${m.id}" ${st.model === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></div>
        <div class="field"><label for="lg-label">${t('Label', 'التسمية')}</label>
          <input class="input" id="lg-label" value="${base}" autocomplete="off" /></div>
      </div>
      <div class="field"><label for="lg-link">${t('Suno link or ID (optional)', 'رابط Suno أو المعرّف (اختياري)')}</label>
        <input class="input mono" id="lg-link" placeholder="https://suno.com/song/…" autocomplete="off" /></div>
      <div class="toggle-grid">
        <label class="switch"><input type="checkbox" id="lg-max" ${st.maxMode ? 'checked' : ''} /><span class="track"></span>Max Mode</label>
        <label class="switch"><input type="checkbox" id="lg-pair" checked /><span class="track"></span>${t('Log both versions (A + B)', 'سجّل النسختين (A + B)')}</label>
        <label class="switch"><input type="checkbox" id="lg-charge" checked /><span class="track"></span>${t('Charge credits', 'اخصم الأرصدة')}</label>
      </div>
      <p class="faint small" id="lg-cost"></p>`,
    actions: [
      { label: t('Cancel', 'إلغاء') },
      { label: t('Log press', 'سجّل'), kind: 'btn-primary', onClick: (dlg) => {
        const q = (s) => dlg.querySelector(s);
        const raw = q('#lg-link').value.trim();
        const sunoId = raw.match(UUID)?.[0] || '';
        const label = q('#lg-label').value.trim() || String(base);
        const common = { model: q('#lg-model').value, maxMode: q('#lg-max').checked, snapshot: { ...song.settings, model: q('#lg-model').value, maxMode: q('#lg-max').checked } };
        const pair = q('#lg-pair').checked;
        if (pair) {
          addVersion(song.id, { ...common, label: `${label}B`, charge: false });
          addVersion(song.id, { ...common, label: `${label}A`, sunoId, charge: q('#lg-charge').checked });
        } else {
          addVersion(song.id, { ...common, label, sunoId, charge: q('#lg-charge').checked });
        }
        toast(t('Press logged', 'تم تسجيل الضغطة'));
        onDone();
      } },
    ],
    onMount: (dlg) => {
      const upd = () => {
        const max = dlg.querySelector('#lg-max').checked;
        const charge = dlg.querySelector('#lg-charge').checked;
        dlg.querySelector('#lg-cost').textContent = charge ? t(`${max ? COSTS.pressMax : COSTS.press} credits will be logged for this press.`, `سيُسجَّل ${max ? COSTS.pressMax : COSTS.press} رصيداً لهذه الضغطة.`) : t('No credits will be logged.', 'لن تُسجَّل أي أرصدة.');
      };
      dlg.querySelectorAll('input[type=checkbox]').forEach((c) => c.addEventListener('change', upd));
      upd();
    },
  });
}
