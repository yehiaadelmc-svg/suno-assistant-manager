// Tiny bilingual helper. Strings are co-located with the views as t(en, ar)
// so no key ever goes missing; knowledge objects use L({ en, ar }).
let current = 'en';
const listeners = new Set();

export const lang = () => current;
export const locale = () => (current === 'ar' ? 'ar-EG' : []);

export function setLang(next) {
  current = next === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = current;
  document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
  listeners.forEach((fn) => fn(current));
}

export const onLang = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export const t = (en, ar) => (current === 'ar' && ar ? ar : en);

export const L = (obj) => {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return (current === 'ar' ? obj.ar : obj.en) ?? obj.en ?? '';
};

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
export const num = (n, opts) => {
  const s = Number(n).toLocaleString('en-US', opts);
  return current === 'ar' ? s.replace(/\d/g, (d) => AR_DIGITS[d]).replace(/,/g, '٬') : s;
};

export function relTime(iso) {
  if (!iso) return '';
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(current === 'ar' ? 'ar-EG' : 'en', { numeric: 'auto' });
  const table = [[60, 'second'], [3600, 'minute'], [86400, 'hour'], [604800, 'day'], [2629800, 'week'], [31557600, 'month']];
  if (diff < 45) return t('just now', 'الآن');
  for (let i = 1; i < table.length; i++) {
    if (diff < table[i][0]) return rtf.format(-Math.round(diff / table[i - 1][0]), table[i - 1][1]);
  }
  return rtf.format(-Math.round(diff / 31557600), 'year');
}
