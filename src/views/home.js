import { getState, budgetSummary, songProgress } from '../store.js';
import { t, num, relTime, L, locale } from '../i18n.js';
import { esc, icon, copyText } from '../ui.js';
import { openNewSongModal, getActiveSongs, songScores, scoreRing, nextStepFor, label, LANGS } from './shared.js';
import { nextLowLoad } from '../engine/advisor.js';
import { PIPELINE } from '../engine/knowledge.js';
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

  root.innerHTML = `
  <section class="view home">
    <header class="hero">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="hero-copy">
        <p class="eyebrow">${greet}${s.settings.handle ? `, ${esc(s.settings.handle)}` : ''} · ${t('Suno v6 production desk', 'مكتب إنتاج Suno v6')}</p>
        <h1>Suno Assistant Manager</h1>
        <p class="lede">${t('Engineer the Style Box, lint lyrics and meta-tags, route v6 / v6-wild settings, log every take and protect your credits — one closed loop from idea to master.', 'هندس صندوق الأسلوب، وافحص الكلمات ووسوم الميتا، ووجّه إعدادات v6 وv6-wild، وسجّل كل نسخة واحمِ أرصدتك — حلقة مغلقة واحدة من الفكرة إلى الماستر.')}</p>
        <div class="row hero-actions">
          <button class="btn btn-primary" id="home-new-song" type="button">${icon('plus')}${t('New song', 'أغنية جديدة')}</button>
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

    <div class="home-grid">
      <section class="card" aria-labelledby="continue-h">
        <div class="card-head">
          <div><h2 id="continue-h">${icon('songs')}${t('Continue working', 'تابع العمل')}</h2><p class="card-sub">${t('Most recently touched songs and their next step.', 'آخر الأغاني التي عملت عليها وخطوتها التالية.')}</p></div>
          <a class="btn btn-sm btn-ghost" href="#/songs" id="home-all-songs">${t('All songs', 'كل الأغاني')}${icon('arrow', 'flip-rtl')}</a>
        </div>
        ${songs.length ? `<div class="song-rows">${songs.slice(0, 4).map((song) => {
          const sc = songScores(song);
          const p = songProgress(song);
          return `<a class="song-row" href="#/song/${esc(song.id)}" id="home-song-${esc(song.id)}">
            <div class="song-row-main">
              <strong dir="auto">${esc(song.title || t('Untitled', 'بلا عنوان'))}</strong>
              <span class="faint">${esc(label(LANGS, song.language))} · ${t('updated', 'آخر تعديل')} ${relTime(song.updatedAt)}</span>
              <span class="next-step">${icon('arrow', 'flip-rtl')}${esc(nextStepFor(song))}</span>
            </div>
            <div class="song-row-scores">${scoreRing(sc.style, true, t('style', 'أسلوب'))}${song.instrumental ? '' : scoreRing(sc.lyrics, true, t('lyrics', 'كلمات'))}</div>
            <div class="song-row-progress"><div class="progress"><i style="width:${p.pct}%"></i></div><small class="faint">${num(p.done)}/10</small></div>
          </a>`;
        }).join('')}</div>` : `<div class="empty">${icon('songs')}<p>${t('No songs yet. Start one from scratch or from a library prompt.', 'لا أغاني بعد. ابدأ من الصفر أو من أمر في المكتبة.')}</p></div>`}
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
      <div class="card-head"><div><h2 id="loop-h">${icon('layers')}${t('The closed loop', 'الحلقة المغلقة')}</h2><p class="card-sub">${t('Ten steps from idea to master. Each song tracks its own progress through them.', 'عشر خطوات من الفكرة إلى الماستر. كل أغنية تتبع تقدمها عبرها.')}</p></div></div>
      <ol class="loop">${PIPELINE.map((p, i) => `<li><span class="loop-n">${num(i + 1)}</span><div><strong>${esc(L(p.title))}</strong><p>${esc(L(p.body))}</p></div></li>`).join('')}</ol>
    </section>
  </section>`;

  root.querySelector('#home-new-song').addEventListener('click', () => openNewSongModal());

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
