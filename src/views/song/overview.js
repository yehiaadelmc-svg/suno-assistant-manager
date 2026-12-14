import { patchSong } from '../../store.js';
import { t, L, num } from '../../i18n.js';
import { esc, icon } from '../../ui.js';
import { PIPELINE } from '../../engine/knowledge.js';
import { LANGS, ROUTES, MODES, songScores, scoreRing, renderFindings, counts } from '../shared.js';

export function render(root, song, ctx) {
  const draw = () => {
    const sc = songScores(song);
    const sCount = counts(sc.st.findings);
    const lCount = counts(sc.ly.findings);
    const auto = {
      prosody: song.lyrics && sc.ly.score >= 80,
      tags: song.lyrics && !sc.ly.findings.some((f) => f.id.startsWith('tag') || f.id === 'end' || f.id === 'no-tags'),
      style: song.style && sc.st.score >= 85,
      route: song.settings.variety === 0 && Boolean(song.settings.model),
      derive: song.versions.length > 0,
    };
    root.innerHTML = `
    <div class="overview-grid">
      <div class="stack">
        <section class="card" aria-labelledby="ov-health">
          <div class="card-head"><h2 id="ov-health">${icon('shield')}${t('Pre-flight health', 'الفحص قبل التوليد')}</h2></div>
          <div class="health">
            <a class="health-item" href="#/song/${song.id}/style" id="ov-go-style">
              ${scoreRing(sc.style, false, t('style', 'أسلوب'))}
              <div><strong>${t('Style Box', 'صندوق الأسلوب')}</strong>
                <p class="faint small">${song.style ? `${num(song.style.length)} ${t('chars', 'حرف')} · ${num(sCount.error || 0)} ${t('errors', 'أخطاء')} · ${num(sCount.warn || 0)} ${t('warnings', 'تحذيرات')}` : t('Not written yet', 'لم يُكتب بعد')}</p></div>
            </a>
            ${song.instrumental ? '' : `<a class="health-item" href="#/song/${song.id}/lyrics" id="ov-go-lyrics">
              ${scoreRing(sc.lyrics, false, t('lyrics', 'كلمات'))}
              <div><strong>${t('Lyrics', 'الكلمات')}</strong>
                <p class="faint small">${song.lyrics ? `${num(sc.ly.metrics.words)} ${t('words', 'كلمة')} · ${num(lCount.error || 0)} ${t('errors', 'أخطاء')} · ${num(lCount.warn || 0)} ${t('warnings', 'تحذيرات')}` : t('Not written yet', 'لم تُكتب بعد')}</p></div>
            </a>`}
          </div>
          <div class="ov-findings">
            ${renderFindings([...sc.st.findings, ...(song.instrumental ? [] : sc.ly.findings)].filter((f) => f.level === 'error' || f.level === 'warn'), { showPass: false, limit: 5 })}
          </div>
        </section>

        <section class="card" aria-labelledby="ov-profile">
          <div class="card-head"><h2 id="ov-profile">${icon('edit')}${t('Song profile', 'ملف الأغنية')}</h2><span class="card-sub">${t('Drives every rule check', 'يحدد كل فحوصات القواعد')}</span></div>
          <div class="stack">
            <div class="grid-2">
              <div class="field"><label for="ov-lang">${t('Vocal language', 'لغة الغناء')}</label>
                <select class="select" id="ov-lang">${LANGS.map((l) => `<option value="${l.id}" ${song.language === l.id ? 'selected' : ''}>${t(l.en, l.ar)}</option>`).join('')}</select></div>
              <div class="field"><label for="ov-mode">${t('Lyric profile', 'نمط الكلمات')}</label>
                <select class="select" id="ov-mode">${MODES.map((m) => `<option value="${m.id}" ${song.mode === m.id ? 'selected' : ''}>${t(m.en, m.ar)}</option>`).join('')}</select></div>
            </div>
            <div class="field"><span class="label">${t('Cultural route', 'المسار الثقافي')}</span>
              <div class="route-picker" role="radiogroup">${ROUTES.map((r) => `<label class="route-opt"><input type="radio" name="ov-route" value="${r.id}" ${song.route === r.id ? 'checked' : ''} id="ov-route-${r.id}" /><span><b>${t(r.en, r.ar)}</b><small>${esc(L(r.desc))}</small></span></label>`).join('')}</div></div>
            <div class="toggle-grid">
              ${[['voiceAttached', 'Saved Voice attached', 'بصمة Voice مرفقة'], ['duet', 'Duet', 'ثنائي'], ['instrumental', 'Instrumental', 'موسيقى فقط'], ['karaoke', 'Minus-one (-1) bed', 'مسار مرافقة (-1)']]
                .map(([key, en, ar]) => `<label class="switch"><input type="checkbox" data-flag="${key}" id="ov-flag-${key}" ${song[key] ? 'checked' : ''} /><span class="track"></span>${t(en, ar)}</label>`).join('')}
            </div>
            <div class="field"><label for="ov-notes">${t('Notes', 'ملاحظات')}</label>
              <textarea class="textarea" id="ov-notes" rows="3" dir="auto" placeholder="${t('Story, references, what the song must feel like…', 'القصة والمراجع وما يجب أن تشعر به الأغنية…')}">${esc(song.notes || '')}</textarea></div>
          </div>
        </section>
      </div>

      <section class="card pipeline-card" aria-labelledby="ov-pipe">
        <div class="card-head"><div><h2 id="ov-pipe">${icon('layers')}${t('Pipeline', 'خط الإنتاج')}</h2><p class="card-sub">${t('Tick steps as you go. “Detected” means the app sees it done.', 'علّم الخطوات أثناء العمل. «مكتشف» تعني أن التطبيق يراها منجزة.')}</p></div>
          <span class="badge badge-amber">${num(Object.values(song.pipeline).filter(Boolean).length)}/10</span></div>
        <ol class="pipeline">
          ${PIPELINE.map((p, i) => `<li class="${song.pipeline[p.id] ? 'done' : ''}">
            <label class="pipe-check"><input type="checkbox" data-step="${p.id}" id="ov-step-${p.id}" ${song.pipeline[p.id] ? 'checked' : ''} /><span class="pipe-box">${icon('check')}</span></label>
            <div><div class="row"><strong><span class="faint">${num(i + 1)}.</span> ${esc(L(p.title))}</strong>${auto[p.id] && !song.pipeline[p.id] ? `<span class="badge badge-green">${t('Detected', 'مكتشف')}</span>` : ''}</div>
            <p class="faint small">${esc(L(p.body))}</p></div>
          </li>`).join('')}
        </ol>
      </section>
    </div>`;

    root.querySelector('#ov-lang').addEventListener('change', (e) => { patchSong(song.id, { language: e.target.value }); ctx.refreshBadges(); });
    root.querySelector('#ov-mode').addEventListener('change', (e) => { patchSong(song.id, { mode: e.target.value }); draw(); });
    root.querySelectorAll('input[name="ov-route"]').forEach((r) => r.addEventListener('change', (e) => { patchSong(song.id, { route: e.target.value }); draw(); ctx.refreshBadges(); }));
    root.querySelectorAll('[data-flag]').forEach((c) => c.addEventListener('change', (e) => {
      const key = e.target.dataset.flag;
      const patch = { [key]: e.target.checked };
      if (key === 'karaoke' && e.target.checked) patch.instrumental = true;
      patchSong(song.id, patch);
      draw(); ctx.refreshBadges();
    }));
    root.querySelector('#ov-notes').addEventListener('input', (e) => patchSong(song.id, { notes: e.target.value }));
    root.querySelectorAll('[data-step]').forEach((c) => c.addEventListener('change', (e) => {
      patchSong(song.id, (s) => { s.pipeline = { ...s.pipeline, [e.target.dataset.step]: e.target.checked }; });
      e.target.closest('li').classList.toggle('done', e.target.checked);
      root.querySelector('.pipeline-card .badge-amber').textContent = `${Object.values(song.pipeline).filter(Boolean).length}/10`;
    }));
  };
  draw();
}
