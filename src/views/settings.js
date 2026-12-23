import { getState, update, exportAll, importAll, resetAll, getAiKey, setAiKey } from '../store.js';
import { t, setLang, lang, num } from '../i18n.js';
import { esc, icon, toast, download, confirmDialog } from '../ui.js';
import { testKey } from '../ai.js';

const AI_MODELS = [
  { id: 'gemini-4-hydrogen', en: 'Gemini 4 Hydrogen — balanced (default)', ar: 'Gemini 4 Hydrogen — متوازن (افتراضي)' },
  { id: 'gemini-4-neon', en: 'Gemini 4 Neon — fastest', ar: 'Gemini 4 Neon — الأسرع' },
  { id: 'gemini-4-argon', en: 'Gemini 4 Argon — deepest writing', ar: 'Gemini 4 Argon — أعمق كتابة' },
  { id: 'gemini-3.5-flash-lite', en: 'Gemini 3.5 Flash-Lite — budget', ar: 'Gemini 3.5 Flash-Lite — اقتصادي' },
];

export function render(root) {
  const s = getState().settings;
  const st = getState();
  const curKey = getAiKey();
  const takes = st.songs.reduce((n, x) => n + x.versions.length, 0);

  root.innerHTML = `
  <section class="view settings-view">
    <header class="page-head">
      <div><p class="eyebrow">${t('Preferences', 'التفضيلات')}</p><h1>${t('Settings', 'الإعدادات')}</h1>
        <p class="lede">${t('Everything lives in this browser. No account, no server — back it up whenever you like.', 'كل شيء محفوظ في هذا المتصفح. بلا حساب وبلا خادم — احفظ نسخة احتياطية متى شئت.')}</p></div>
    </header>

    <div class="settings-grid">
      <section class="card" aria-labelledby="set-gen">
        <div class="card-head"><h2 id="set-gen">${icon('globe')}${t('General', 'عام')}</h2></div>
        <div class="stack">
          <div class="field"><span class="label">${t('Interface language', 'لغة الواجهة')}</span>
            <div class="seg" id="set-lang"><button type="button" data-lang="en" id="set-lang-en" class="${lang() === 'en' ? 'on' : ''}">English</button><button type="button" data-lang="ar" id="set-lang-ar" class="${lang() === 'ar' ? 'on' : ''}">العربية</button></div></div>
          <div class="field"><label for="set-handle">${t('Your name or Suno handle', 'اسمك أو حسابك على Suno')}</label>
            <input class="input" id="set-handle" value="${esc(s.handle)}" placeholder="@yourhandle" autocomplete="off" dir="auto" /></div>
        </div>
      </section>

      <section class="card" aria-labelledby="set-ai">
        <div class="card-head"><div><h2 id="set-ai">${icon('sparkle')}${t('AI copilot (optional)', 'المساعد الذكي (اختياري)')}</h2><p class="card-sub">${t('Drafts Style Boxes and Egyptian lyrics with Gemini. All rule checks work without it.', 'يكتب صناديق الأسلوب والكلمات المصرية عبر Gemini. كل فحوصات القواعد تعمل بدونه.')}</p></div>
          <span class="badge ${curKey ? 'badge-green' : ''}" id="set-ai-badge">${curKey ? t('Connected', 'متصل') : t('Not set', 'غير مضبوط')}</span></div>
        <form class="stack" id="set-ai-form" autocomplete="off">
          <div class="field"><label for="set-key">${t('Gemini API key', 'مفتاح Gemini API')}</label>
            <div class="key-row"><input class="input mono" id="set-key" type="password" value="${esc(curKey)}" placeholder="AIza…" autocomplete="new-password" spellcheck="false" />
              <button class="icon-btn" id="set-key-show" type="button" title="${t('Show / hide', 'إظهار / إخفاء')}">${icon('key')}</button></div>
            <label class="switch small"><input type="checkbox" id="set-key-remember" ${s.rememberKey ? 'checked' : ''} /><span class="track"></span>${t('Remember key on this device (otherwise cleared when tab closes)', 'تذكّر المفتاح على هذا الجهاز (وإلا يُمسح عند إغلاق التبويب)')}</label>
            <p class="faint small">${t('Kept separate from your song data, sent only to generativelanguage.googleapis.com, and never included in backups.', 'يُحفظ منفصلاً عن بيانات الأغاني، ويُرسل فقط إلى generativelanguage.googleapis.com، ولا يُضمَّن في النسخ الاحتياطية.')} <a class="link" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" id="set-key-get">${t('Get a key', 'احصل على مفتاح')}${icon('external')}</a></p></div>
          <div class="field"><label for="set-model">${t('Model', 'النموذج')}</label>
            <select class="select" id="set-model">${AI_MODELS.map((m) => `<option value="${m.id}" ${s.aiModel === m.id ? 'selected' : ''}>${t(m.en, m.ar)}</option>`).join('')}</select></div>
          <div class="row"><button class="btn btn-sm" id="set-test" type="submit">${icon('check')}${t('Test connection', 'اختبر الاتصال')}</button><span class="small" id="set-test-out"></span></div>
        </form>
      </section>

      <section class="card" aria-labelledby="set-data">
        <div class="card-head"><h2 id="set-data">${icon('shield')}${t('Your data', 'بياناتك')}</h2></div>
        <dl class="tk-stats compact">
          <div><dt>${t('Songs', 'الأغاني')}</dt><dd>${num(st.songs.length)}</dd></div>
          <div><dt>${t('Takes', 'النسخ')}</dt><dd>${num(takes)}</dd></div>
          <div><dt>${t('Ledger', 'السجل')}</dt><dd>${num(st.ledger.length)}</dd></div>
          <div><dt>${t('Favorites', 'المفضلة')}</dt><dd>${num(st.favorites.length)}</dd></div>
        </dl>
        <div class="row">
          <button class="btn btn-sm" id="set-export" type="button">${icon('download')}${t('Export backup', 'تصدير نسخة احتياطية')}</button>
          <label class="btn btn-sm btn-ghost" for="set-import" id="set-import-label">${icon('upload')}${t('Import backup', 'استيراد نسخة احتياطية')}</label>
          <input type="file" id="set-import" accept="application/json,.json" hidden />
        </div>
        <hr class="divider" />
        <div class="row-between danger-row"><div><strong>${t('Reset everything', 'إعادة ضبط كل شيء')}</strong><p class="faint small">${t('Deletes all songs, takes and the ledger from this browser.', 'يحذف كل الأغاني والنسخ والسجل من هذا المتصفح.')}</p></div>
          <button class="btn btn-sm btn-danger" id="set-reset" type="button">${icon('trash')}${t('Reset', 'إعادة ضبط')}</button></div>
      </section>

      <section class="card about" aria-labelledby="set-about">
        <div class="card-head">
          <h2 id="set-about">${icon('info')}${t('About', 'حول التطبيق')}</h2>
          <span class="badge badge-amber" dir="ltr">v2.0.0-suno-v6-calibrated</span>
        </div>
        <p class="muted">${t('Suno Assistant Manager v2.0 combines the Studio Blueprint & Prompt Architect (8 Quick Studio Cores, Beginner/Expert/Pro tiers, 3-proposal compiler, S1–S10 Settings Matrix, Guitars & Strings rigs) with 800 strictly scrubbed producer prompts.', 'يجمع Suno Assistant Manager v2.0 بين مهندس المخطط الاستوديوي المعاير (٨ أنوية سريعة، ٣ مستويات تفصيل، مولّد ٣ مقترحات، مصفوفة S1–S10، الجيتار والوتريات) و٨٠٠ أمر إنتاجي مُنقّى بالكامل.')}</p>
        <div class="row">
          <button class="btn btn-xs btn-ghost" id="set-reload-app" type="button">${icon('bolt')}${t('Reload latest web update', 'تحديث الصفحة لأحدث إصدار')}</button>
        </div>
        <p class="faint small">${t('Independent tool — not affiliated with Suno, Inc.', 'أداة مستقلة — غير تابعة لشركة Suno.')}</p>
      </section>
    </div>
  </section>`;

  const q = (sel) => root.querySelector(sel);
  q('#set-reload-app')?.addEventListener('click', () => {
    const base = location.origin + location.pathname;
    location.replace(`${base}?v=${Date.now()}${location.hash || '#/'}`);
  });
  const setS = (fn) => update((x) => { x.settings = { ...x.settings }; fn(x.settings); }, 'settings');

  q('#set-lang').addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (!b || b.dataset.lang === lang()) return;
    setS((x) => { x.lang = b.dataset.lang; });
    setLang(b.dataset.lang);
  });
  q('#set-handle').addEventListener('input', (e) => setS((x) => { x.handle = e.target.value.trim(); }));
  const syncKey = () => {
    const val = q('#set-key').value.trim();
    const rem = q('#set-key-remember').checked;
    setAiKey(val, rem);
    const on = Boolean(val);
    q('#set-ai-badge').className = `badge ${on ? 'badge-green' : ''}`;
    q('#set-ai-badge').textContent = on ? t('Connected', 'متصل') : t('Not set', 'غير مضبوط');
    q('#set-test-out').textContent = '';
  };
  q('#set-key').addEventListener('input', syncKey);
  q('#set-key-remember').addEventListener('change', syncKey);
  q('#set-key-show').addEventListener('click', () => { const k = q('#set-key'); k.type = k.type === 'password' ? 'text' : 'password'; });
  q('#set-model').addEventListener('change', (e) => setS((x) => { x.aiModel = e.target.value; }));
  q('#set-ai-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const out = q('#set-test-out');
    if (!getAiKey()) { out.className = 'small red'; out.textContent = t('Paste a key first.', 'الصق المفتاح أولاً.'); return; }
    out.className = 'small faint'; out.innerHTML = `<span class="spinner spinner-sm"></span>`;
    try {
      await testKey();
      out.className = 'small green'; out.textContent = t('Connected — the copilot is ready.', 'متصل — المساعد جاهز.');
    } catch (err) {
      out.className = 'small red'; out.textContent = err.message === 'NO_KEY' ? t('Paste a key first.', 'الصق المفتاح أولاً.') : err.message;
    }
  });

  q('#set-export').addEventListener('click', () => {
    download(`suno-assistant-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(exportAll(), null, 2), 'application/json');
    toast(t('Backup downloaded', 'تم تنزيل النسخة الاحتياطية'));
  });
  q('#set-import').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const ok = await confirmDialog(t('Replace current data?', 'استبدال البيانات الحالية؟'), t(`This backup has ${data.songs?.length ?? 0} songs. Your current songs, takes and ledger will be replaced.`, `تحتوي النسخة على ${num(data.songs?.length ?? 0)} أغنية. ستُستبدل أغانيك ونسخك وسجلك الحالي.`), t('Import', 'استيراد'), false);
      if (!ok) return;
      importAll(data);
      if (data.settings?.lang) setLang(getState().settings.lang);
      toast(t('Backup imported', 'تم استيراد النسخة الاحتياطية'));
    } catch (err) {
      toast(t('Could not read that file', 'تعذرت قراءة الملف') + ` — ${err.message}`, 'err');
    } finally { e.target.value = ''; }
  });
  q('#set-reset').addEventListener('click', async () => {
    const ok = await confirmDialog(t('Reset everything?', 'إعادة ضبط كل شيء؟'), t('All songs, takes, favorites and the ledger will be deleted. Export a backup first if you might need them.', 'ستُحذف كل الأغاني والنسخ والمفضلة والسجل. صدّر نسخة احتياطية أولاً إن كنت قد تحتاجها.'), t('Reset', 'إعادة ضبط'));
    if (!ok) return;
    resetAll();
    setLang(getState().settings.lang);
    toast(t('Fresh start', 'بداية جديدة'));
  });
}
