import { loadLibrary, routeForPrompt } from '../data/library.js';
import { t, num } from '../i18n.js';
import { esc, icon, openModal } from '../ui.js';

// Searchable prompt picker used from the Style tab.
export function openLibraryPicker(onPick) {
  openModal({
    title: t('Load a prompt from the library', 'حمّل أمراً من المكتبة'),
    wide: true,
    body: `<label class="input-icon">${icon('search')}<input class="input" id="lp-search" type="search" placeholder="${t('Search 800 prompts — genre, instrument, mood…', 'ابحث في ٨٠٠ أمر — نوع، آلة، مزاج…')}" autocomplete="off" /></label>
      <div id="lp-results" class="lp-results"><div class="view-loading"><span class="spinner"></span></div></div>`,
    onMount: async (dlg) => {
      const input = dlg.querySelector('#lp-search');
      const out = dlg.querySelector('#lp-results');
      let lib;
      try {
        lib = await loadLibrary();
      } catch (err) {
        if (out) out.innerHTML = `<p class="small red">${esc(t('Could not load prompt library', 'تعذر تحميل مكتبة الأوامر'))}: ${esc(err.message)}</p>`;
        return;
      }
      if (!dlg.open) return;
      const draw = () => {
        const q = input.value.trim().toLowerCase();
        const terms = q.split(/\s+/).filter(Boolean);
        const hits = lib.prompts.filter((p) => terms.every((w) => p.search.includes(w))).slice(0, 40);
        out.innerHTML = hits.length ? hits.map((p) => `
          <button type="button" class="lp-item" data-id="${p.id}" id="lp-${p.id}">
            <span class="row-between"><strong>${esc(p.title)}</strong><span class="faint mono small">${num(p.chars)}</span></span>
            <span class="faint small">${esc(lib.catMap[p.cat].name)}</span>
            <span class="lp-text mono" dir="ltr">${esc(p.text)}</span>
          </button>`).join('') : `<p class="faint">${t('No prompts match.', 'لا توجد أوامر مطابقة.')}</p>`;
      };
      draw();
      input.focus();
      input.addEventListener('input', draw);
      out.addEventListener('click', (e) => {
        const b = e.target.closest('[data-id]');
        if (!b) return;
        const p = lib.prompts.find((x) => x.id === b.dataset.id);
        onPick(p, lib.catMap[p.cat], routeForPrompt(p));
        dlg.close();
      });
    },
  });
}
