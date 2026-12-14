let cache = null;
export async function loadLibrary() {
  if (cache) return cache;
  const mod = await import('./prompts.json');
  const data = mod.default;
  const catMap = Object.fromEntries(data.categories.map((c) => [c.id, c]));
  data.prompts.forEach((p) => { p.chars = p.text.length; p.search = `${p.title} ${p.text} ${catMap[p.cat]?.name || ''}`.toLowerCase(); });
  cache = { ...data, catMap };
  return cache;
}

export function promptOfTheDay(lib, date = new Date()) {
  const seed = Number(date.toISOString().slice(0, 10).replace(/-/g, ''));
  return lib.prompts[(seed * 7919) % lib.prompts.length];
}

// Vol. 1 cat 3: prompts 41–48 use the firewall, 49–60 are authentic regional grooves.
export function routeForPrompt(p) {
  if (p.cat === 'B09') return 'firewall';
  if (p.cat === 'B10' || p.cat === 'B11') return 'regional';
  if (p.cat === 'A03') return p.n <= 48 ? 'firewall' : 'regional';
  return 'general';
}

export function flagsForPrompt(p) {
  const low = p.text.toLowerCase();
  const karaoke = p.cat === 'B19' || /minus-one|karaoke|backing bed|\(-1\)/i.test(`${p.title} ${p.text}`);
  const duet = /\bduet\b/.test(low);
  const instrumental = karaoke || ['A17', 'A19', 'B16', 'B17'].includes(p.cat) && !/choir|vocal|singer/.test(low);
  return { karaoke, duet, instrumental };
}
