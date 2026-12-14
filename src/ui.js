// Shared UI helpers: escaping, icons, toasts, modal, clipboard, downloads.
import { t } from './i18n.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  songs: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  library: '<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16.5 4.6 3.8-1 3.2 15.4-3.8 1z" transform="translate(-2 1)"/>',
  playbook: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  credits: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2 3 .9 3 2.1-1.3 1.9-3 1.9c-1.5 0-2.6-.6-3.1-1.6M12 6.5v11"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  wand: '<path d="m15 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1zM5 21 17 9l-2-2L3 19z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  wave: '<path d="M2 12h2l2-6 3 12 3-9 2 6 2-3h6"/>',
  scalpel: '<path d="M20 4 9 15l-2 5 5-2L23 7zM3 21l4-4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  lyrics: '<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="17" r="2.5"/><path d="M20.5 17V9"/>',
  pack: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  takes: '<path d="M3 6h18M3 12h18M3 18h12"/>',
  overview: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
  external: '<path d="M14 4h6v6M20 4 10 14M19 14v6H4V5h6"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  guitar: '<path d="m20 4-4.5 4.5"/><path d="M19 3l2 2"/><path d="M15.5 8.5c-1.8-.4-3.6.2-4.8 1.5-.8.8-1.1 1.9-1.7 2.5-.6.6-1.7.9-2.5 1.7-1.9 1.9-1.9 4.9 0 6.8 1.9 1.9 4.9 1.9 6.8 0 .8-.8 1.1-1.9 1.7-2.5.6-.6 1.7-.9 2.5-1.7 1.3-1.2 1.9-3 1.5-4.8z"/><circle cx="10" cy="14" r="1.3"/>',
  strings: '<path d="M19 3 5 17"/><path d="M21 5 7 19"/><path d="M9 6c2-2 5-2 7 0s2 5 0 7c-1 1-2.2 1.4-3.2 2.4-1 1-1.4 2.2-2.4 3.2-1.8 1.8-4.6 1.8-6.4 0-1.8-1.8-1.8-4.6 0-6.4 1-1 2.2-1.4 3.2-2.4C8.2 8.8 8 7 9 6z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
};

export const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${P[name] || P.info}</svg>`;

export const logo = (id = 'lg') => `<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="9" fill="url(#${id})"/><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f5b54a"/><stop offset="1" stop-color="#d9822b"/></linearGradient></defs><g stroke="#1a140b" stroke-width="2.2" stroke-linecap="round"><path d="M8 13v6"/><path d="M12 9v14"/><path d="M16 12v8"/><path d="M20 7v18"/><path d="M24 11v10"/></g></svg>`;

// Toasts --------------------------------------------------------------------
let toastSeq = 0;
export function toast(message, kind = 'ok', action = null) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  const hasAction = Boolean(action && typeof action.onClick === 'function');
  const btnId = hasAction ? (action.id || `toast-act-${++toastSeq}`) : '';
  el.className = `toast toast-${kind}${hasAction ? ' toast-interactive' : ''}`;
  el.innerHTML = `${icon(kind === 'err' ? 'alert' : 'check')}<span>${esc(message)}</span>${hasAction ? `<button type="button" class="btn btn-xs toast-act" id="${esc(btnId)}">${esc(action.label || t('Undo', 'تراجع'))}</button>` : ''}`;
  root.appendChild(el);
  const dismiss = () => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 280);
  };
  const timer = setTimeout(dismiss, hasAction ? 4800 : 2600);
  if (hasAction) {
    el.querySelector('button')?.addEventListener('click', () => {
      clearTimeout(timer);
      action.onClick();
      dismiss();
    }, { once: true });
  }
  requestAnimationFrame(() => el.classList.add('show'));
}

// Clipboard -----------------------------------------------------------------
export async function copyText(text, label, btn = null) {
  const target = btn || (typeof document !== 'undefined' && document.activeElement?.tagName === 'BUTTON' ? document.activeElement : null);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
  }
  if (target) {
    target.classList.add('is-copied');
    setTimeout(() => target.classList.remove('is-copied'), 1100);
  }
  toast(label ? t(`${label} copied`, `تم نسخ ${label}`) : t('Copied to clipboard', 'تم النسخ'));
}

export function download(filename, content, type = 'text/plain') {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

// Modal -----------------------------------------------------------------------
export function openModal({ title, body, actions = [], wide = false, onMount }) {
  const dlg = document.getElementById('modal');
  dlg.className = `modal ${wide ? 'modal-wide' : ''}`;
  dlg.innerHTML = `
    <form method="dialog" class="modal-card">
      <header class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" value="cancel" aria-label="${t('Close', 'إغلاق')}" id="modal-close">${icon('x')}</button></header>
      <div class="modal-body">${body}</div>
      ${actions.length ? `<footer class="modal-foot">${actions.map((a, i) => `<button type="button" class="btn ${esc(a.kind || 'btn-ghost')}" data-modal-action="${i}" id="modal-action-${i}">${esc(a.label)}</button>`).join('')}</footer>` : ''}
    </form>`;
  dlg.querySelectorAll('[data-modal-action]').forEach((b) => b.addEventListener('click', async () => {
    const a = actions[Number(b.dataset.modalAction)];
    const keep = a.onClick ? await a.onClick(dlg) : false;
    if (keep !== true) dlg.close();
  }));
  const ac = new AbortController();
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }, { signal: ac.signal });
  dlg.addEventListener('close', () => ac.abort(), { once: true });
  dlg.showModal();
  onMount?.(dlg);
  return dlg;
}

export function confirmDialog(title, message, confirmLabel, danger = true) {
  return new Promise((resolve) => {
    const dlg = openModal({
      title,
      body: `<p class="muted">${esc(message)}</p>`,
      actions: [
        { label: t('Cancel', 'إلغاء'), onClick: () => resolve(false) },
        { label: confirmLabel, kind: danger ? 'btn-danger' : 'btn-primary', onClick: () => resolve(true) },
      ],
    });
    dlg.addEventListener('close', () => resolve(false), { once: true });
  });
}

export const debounce = (fn, ms = 200) => { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; };

export function levelIcon(level) {
  return { error: icon('x'), warn: icon('alert'), info: icon('info'), pass: icon('check') }[level];
}

export function scoreTone(score) {
  if (score >= 85) return 'good';
  if (score >= 60) return 'mid';
  return 'low';
}
