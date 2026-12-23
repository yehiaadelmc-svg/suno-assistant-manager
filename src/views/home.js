import { getState, budgetSummary, songProgress } from '../store.js';
import { t, num, relTime, L, locale } from '../i18n.js';
import { esc, icon, copyText } from '../ui.js';
import {
  openNewSongModal, launchQuickCoreSong, getActiveSongs, songScores, scoreRing, nextStepFor, label, LANGS,
} from './shared.js';
import { nextLowLoad } from '../engine/advisor.js';
import { PIPELINE } from '../engine/knowledge.js';
import { QUICK_STUDIO_CORES, ADAPTIVE_SPECTRAL_CLAUSES, SETTINGS_MATRIX } from '../engine/taxonomy.js';
import { loadLibrary, promptOfTheDay, routeForPrompt, flagsForPrompt } from '../data/library.js';

export function render(root) {
  const s = getState();
  const songs = getActiveSongs();
  const b = budgetSummary();
  const w = nextLowLoad();
  const takes = songs.reduce((n, x) => n + x.versions.length, 0);
  const fmtT = (d) => d.toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
  const hour = new Date().getHours();
  const greet = hour < 12 ? t('Good morning', 'صباح الخير') : hour < 18 ? t('Good afternoon', 'مساء الخير') : t('Good evening', 'مساء النور');
  const firstSong = songs[0];
  let coreLang = firstSong?.language || 'ar-eg';

  root.innerHTML = `
  <section class="view home">
    <header class="hero">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="hero-copy">
        <p class="eyebrow">${greet}${s.settings.handle ? `, ${esc(s.settings.handle)}` : ''} · ${t('Suno v6 production desk', 'مكتب إنتاج Suno v6')} <span class="badge badge-amber" dir="ltr">v2.0 Calibrated</span></p>
        <h1>Suno Assistant Manager</h1>
        <p class="lede">${t('Architect calibrated 350–650 char Style Boxes with 8 Quick Studio Cores, Guitars & Strings rigs, 3 instant studio proposals, S1–S10 Settings Matrix, and zero forbidden tokens.', 'هندس صناديق أسلوب معايرة (٣٥٠–٦٥٠ حرفاً) عبر ٨ أنوية استوديو سريعة، والجيتار والوتريات، و٣ مقترحات فورية، ومصفوفة إعدادات S1–S10، وخلو تام من المحظورات.')}</p>
        <div class="row hero-actions">
          <button class="btn btn-primary" id="home-new-song" type="button">${icon('plus')}${t('New song', 'أغنية جديدة')}</button>
          ${firstSong
            ? `<a class="btn" href="#/song/${esc(firstSong.id)}/style" id="home-open-architect">${icon('bolt')}${t('Studio Blueprint Architect', 'مهندس المخطط الاستوديوي')}</a>`
            : `<button class="btn" id="home-open-architect" type="button">${icon('bolt')}${t('Studio Blueprint Architect', 'مهندس المخطط الاستوديوي')}</button>`}
          <a class="btn btn-ghost" href="#/library" id="home-open-library">${icon('library')}${t('Browse 800 prompts', 'تصفح ٨٠٠ أمر')}</a>
        </div>
      </div>
      <dl class="hero-stats">
        <div><dt>${t('Songs', 'الأغاني')}</dt><dd>${num(songs.length)}</dd></div>
        <div><dt>${t('Takes logged', 'نسخ مسجلة')}</dt><dd>${num(takes)}</dd></div>
        <div><dt>${t('Credits left', 'أرصدة متبقية')}</dt><dd>${num(b.creditsLeft)}</dd></div>
        <div><dt>${t('Downloads left', 'تنزيلات متبقية')}</dt><dd>${num(b.downloadsLeft)}</dd></div>
      </dl>
    </header>

    <section class="card home-cores-card" id="home-cores-card" aria-labelledby="cores-h">
      <div class="card-head">
        <div>
          <h2 id="cores-h">${icon('bolt')}${t('Quick Studio Cores · 1-Click Calibrated v6 Rigs', 'أنوية الاستوديو السريعة · قوالب v6 معايرة بضغطة واحدة')}</h2>
          <p class="card-sub">${t('Click any core to launch a calibrated song with 3 ready proposals, Guitar & Strings rig, Firewall excludes, and S1–S10 routing.', 'اضغط أي نواة لإنشاء أغنية معايرة مع ٣ مقترحات جاهزة، وإعداد الجيتار والوتريات، وجدار الاستبعادات، وتوجيه S1–S10.')}</p>
        </div>
        <div class="seg seg-sm" id="home-core-lang" role="group" aria-label="${t('Vocal dialect for quick core', 'لهجة الغناء للنواة السريعة')}">
          ${LANGS.map((l) => `<button type="button" data-clang="${l.id}" id="home-clang-${l.id}" class="${coreLang === l.id ? 'on' : ''}">${esc(t(l.en.replace(' Arabic', ''), l.ar))}</button>`).join('')}
        </div>
      </div>
      <div class="home-cores-grid" id="home-cores-grid">
        ${QUICK_STUDIO_CORES.map((c) => {
          const prof = ADAPTIVE_SPECTRAL_CLAUSES[c.mixProfile]?.short || 'Profile A';
          const sc = SETTINGS_MATRIX.find((x) => x.id === c.scenario);
          return `
          <button type="button" class="pal-tile home-core-tile" data-launch-core="${c.id}" id="home-core-${c.id}">
            <span class="pal-tile-top">
              <strong dir="auto">${esc(L(c.label))}</strong>
              <span class="bp-core-meta">
                <span class="badge" dir="ltr">${esc(c.model)}</span>
                <span class="badge badge-amber" dir="ltr">${esc(prof)}</span>
              </span>
            </span>
            <small class="mono faint">${sc ? `<span dir="ltr">${esc(sc.code)}</span> · ` : ''}${t('Excludes', 'استبعاد')}: <span dir="ltr">${esc(c.exclude)}</span></small>
          </button>`;
        }).join('')}
      </div>
    </section>

    <div class="home-grid">
      <section class="card" aria-labelledby="continue-h">
        <div class="card-head">
          <div><h2 id="continue-h">${icon('songs')}${t('Continue working', 'تابع العمل')}</h2><p class="card-sub">${t('Most recently touched songs and their next step.', 'آخر الأغاني التي عملت عليها وخطوتها التالية.')}</p></div>
          <a class="btn btn-sm btn-ghost" href="#/songs" id="home-all-songs">${t('All songs', 'كل الأغاني')}${icon('arrow', 'flip-rtl')}</a>
        </div>
        ${songs.length ? `<div class="song-rows">${songs.slice(0, 4).map((song) => {
          const sc = songScores(song);
          const p = songProgress(song);
          const mat = SETTINGS_MATRIX.find((x) => x.id === song.settings?.scenario);
          return `<a class="song-row" href="#/song/${esc(song.id)}/style" id="home-song-${esc(song.id)}">
            <div class="song-row-main">
              <strong dir="auto">${esc(song.title || t('Untitled', 'بلا عنوان'))}</strong>
              <span class="faint">${esc(label(LANGS, song.language))}${mat ? ` · ${mat.code}` : ''} · ${t('updated', 'آخر تعديل')} ${relTime(song.updatedAt)}</span>
              <span class="next-step">${icon('arrow', 'flip-rtl')}${esc(nextStepFor(song))}</span>
            </div>
            <div class="song-row-scores">${scoreRing(sc.style, true, t('style', 'أسلوب'))}${song.instrumental ? '' : scoreRing(sc.lyrics, true, t('lyrics', 'كلمات'))}</div>
            <div class="song-row-progress"><div class="progress"><i style="width:${p.pct}%"></i></div><small class="faint">${num(p.done)}/10</small></div>
          </a>`;
        }).join('')}</div>` : `<div class="empty">${icon('songs')}<p>${t('No songs yet. Pick a Quick Studio Core above or start from a library prompt.', 'لا أغاني بعد. اختر نواة استوديو سريعة بالأعلى أو ابدأ من المكتبة.')}</p></div>`}
      </section>

      <aside class="stack">
        <section class="card window-card ${w.active ? 'is-live' : ''}" aria-labelledby="window-h">
          <div class="card-head"><h2 id="window-h">${icon('clock')}${t('Render window', 'نافذة التوليد')}</h2>${w.active ? `<span class="badge badge-green">${t('Open now', 'مفتوحة الآن')}</span>` : `<span class="badge">${t('Closed', 'مغلقة')}</span>`}</div>
          <p class="window-time">${fmtT(w.start)} – ${fmtT(w.end)}</p>
          <p class="muted small">${t('Lowest global load: 06:00–11:00 UTC (09:00–14:00 Kuwait). Schedule master renders here to reduce vocal drift, metallic phase above 10 kHz and 200–350 Hz mud.', 'أدنى حمل عالمي: 06:00–11:00 UTC (09:00–14:00 بتوقيت الكويت). جدول توليدات الماستر هنا لتقليل انجراف الصوت والرنين المعدني فوق 10 kHz ووحل 200–350 Hz.')}</p>
        </section>
        <section class="card potd" aria-labelledby="potd-h">
          <div class="card-head"><h2 id="potd-h">${icon('star')}${t('Prompt of the day', 'أمر اليوم')}</h2><span class="badge" id="potd-cat">…</span></div>
          <div id="potd-body"><div class="spinner"></div></div>
        </section>
      </aside>
    </div>

    <section class="card loop-card" aria-labelledby="loop-h">
      <div class="card-head"><div><h2 id="loop-h">${icon('layers')}${t('The closed loop · Calibrated v2.0', 'الحلقة المغلقة · معايرة v2.0')}</h2><p class="card-sub">${t('Ten steps from idea to master. Strict 5-rule Forbidden Style Box guardrails enforced.', 'عشر خطوات من الفكرة إلى الماستر مع تطبيق صارم لحواجز المحظورات الخمسة.')}</p></div></div>
      <ol class="loop">${PIPELINE.map((p, i) => `<li><span class="loop-n">${num(i + 1)}</span><div><strong>${esc(L(p.title))}</strong><p>${esc(L(p.body))}</p></div></li>`).join('')}</ol>
    </section>
  </section>`;

  root.querySelector('#home-new-song').addEventListener('click', () => openNewSongModal());
  const archBtn = root.querySelector('button#home-open-architect');
  if (archBtn) archBtn.addEventListener('click', () => launchQuickCoreSong(QUICK_STUDIO_CORES[0].id, coreLang));

  root.querySelector('#home-core-lang').addEventListener('click', (e) => {
    const b = e.target.closest('[data-clang]');
    if (!b) return;
    coreLang = b.dataset.clang;
    root.querySelectorAll('#home-core-lang button').forEach((x) => x.classList.toggle('on', x === b));
  });

  root.querySelector('#home-cores-grid').addEventListener('click', (e) => {
    const tile = e.target.closest('[data-launch-core]');
    if (!tile) return;
    launchQuickCoreSong(tile.dataset.launchCore, coreLang);
  });

  let alive = true;
  loadLibrary().then((lib) => {
    if (!alive) return;
    const p = promptOfTheDay(lib);
    const cat = lib.catMap[p.cat];
    const body = root.querySelector('#potd-body');
    if (!body) return;
    root.querySelector('#potd-cat').textContent = cat.name.split(',')[0];
    body.innerHTML = `
      <h3 class="potd-title">${esc(p.title)}</h3>
      <p class="potd-text mono" dir="ltr">${esc(p.text)}</p>
      <div class="row potd-actions">
        <button class="btn btn-sm" id="potd-copy" type="button">${icon('copy')}${t('Copy', 'نسخ')}</button>
        <button class="btn btn-sm btn-primary" id="potd-use" type="button">${icon('plus')}${t('Start a song', 'ابدأ أغنية')}</button>
        <span class="faint small mono">${num(p.chars)} ${t('chars', 'حرف')}</span>
      </div>`;
    body.querySelector('#potd-copy').addEventListener('click', () => copyText(p.text, t('Prompt', 'الأمر')));
    body.querySelector('#potd-use').addEventListener('click', () => openNewSongModal({ title: p.title, style: p.text, exclude: cat.exclude, sourcePromptId: p.id, route: routeForPrompt(p), ...flagsForPrompt(p) }));
  }).catch((err) => {
    if (!alive) return;
    const body = root.querySelector('#potd-body');
    if (body) body.innerHTML = `<p class="small red">${esc(t('Could not load prompt library', 'تعذر تحميل مكتبة الأوامر'))}: ${esc(err.message)}</p>`;
  });
  return () => { alive = false; };
}
