// Optional Gemini copilot (Interactions API, REST). The key is the user's own,
// stored in sessionStorage by default (or localStorage when Remember is enabled) and sent only to Google.
import { getState, getAiKey } from './store.js';
import { SPECTRAL_CLAUSE } from './engine/knowledge.js';
import { scrubForbiddenStyle } from './engine/styleLint.js';

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';

export const aiReady = () => Boolean(getAiKey());

function outputText(json) {
  if (json.output_text) return json.output_text;
  const steps = json.steps || [];
  const outs = steps.filter((s) => s.type === 'model_output');
  const last = outs[outs.length - 1];
  return (last?.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('');
}

export async function callGemini({ system, input, schema, maxTokens = 4096, signal }) {
  const aiKey = getAiKey();
  const { aiModel } = getState().settings;
  if (!aiKey) throw new Error('NO_KEY');
  const body = {
    model: aiModel || 'gemini-4-hydrogen',
    store: false,
    system_instruction: system,
    input,
    generation_config: { max_output_tokens: maxTokens },
  };
  if (schema) body.response_format = { type: 'text', mime_type: 'application/json', schema };
  const timeoutSig = typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(45000) : undefined;
  const effSignal = signal && timeoutSig && AbortSignal.any ? AbortSignal.any([signal, timeoutSig]) : (signal || timeoutSig);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': aiKey, 'Api-Revision': '2026-05-20' },
    body: JSON.stringify(body),
    signal: effSignal,
  });
  const json = await res.json().catch(() => ({}));
  const payload = Array.isArray(json) ? json[0] : json;
  if (!res.ok || payload.error) throw new Error(payload?.error?.message || `HTTP ${res.status}`);
  const text = outputText(payload);
  if (!schema) return text;
  try {
    return JSON.parse(text.replace(/^```json\s*|```$/g, ''));
  } catch {
    throw new Error('The model returned malformed JSON. Try again.');
  }
}

const STYLE_SYSTEM = `You are a Suno v6 production engineer. Write a Style Box ("producer's creative brief") for Suno Custom Mode following these rules strictly:
- 385–650 characters, 3–6 production sentences separated by semicolons, written in studio production phrasing.
- Six slots in order: (1) precise sub-genre + era/studio anchor + gender-neutral vocal anchor (max two sub-influences, never artist names); (2) rhythmic pulse/groove + bass-kick lock (describe feel and subdivision only — NEVER include any BPM number); (3) gender-neutral vocal texture, mic proximity, phrasing arc & allowed dialect; (4) 3–5 instruments tied to physical playing verbs, never two lead instruments fighting the singer; (5) sectional energy arc, widening the final chorus through vocal delivery rather than added clutter; (6) end with a v6 spectral compensation clause such as "${SPECTRAL_CLAUSE}".
- STRICT FORBIDDEN CONTENT (NEVER output any of these in slots or style):
  1. NO BPM numbers or the word "BPM".
  2. NO specific musical keys, maqam names, or pitch-named tunings (no C minor, F# major, drop-D, Hijaz, etc.).
  3. NO vocal gender or gendered registers (no male, female, man, woman, boy, girl, baritone, tenor, alto, contralto, soprano, mezzo, diva, crooner, falsetto).
  4. NO word "live" anywhere (never write live, live-room, live-band, live drums — use studio room or organic acoustic instead).
  5. NO language, dialect, or national-linguistic names EXCEPT "Arabic", "Egyptian", "Khaleeji", and "Kuwaiti".
- Never write negations ("no X"), square brackets, DSP numbers (LUFS, dB, ratios, %), timestamps or vague words like emotional/masterpiece.
- If the vocal is Arabic over a purely Western arrangement, apply the Genre-Slot Firewall: no Arabic/geographic word in the first 100 characters; mention the dialect only inside the vocal slot (e.g. "conversational Egyptian Arabic phrasing" or "expressive Kuwaiti Arabic vocal cadence"); exclusions must include darbuka, tabla, riq, oriental percussion.
- Put all exclusions in "exclude" as 2–5 bare nouns without the word "no".`;

export async function draftStyle({ idea, route, voiceAttached, instrumental, karaoke, signal }) {
  const out = await callGemini({
    system: STYLE_SYSTEM,
    input: `Song idea: ${idea}\nRoute: ${route}${voiceAttached ? '\nA saved Voice is attached.' : ''}${instrumental ? '\nInstrumental = On.' : ''}${karaoke ? '\nThis is a minus-one karaoke backing bed: use accompaniment wording, never "instrumental", no solo instruments; exclude lead melody, solos, counter-melodies, vocal-like instrumental hooks.' : ''}`,
    signal,
    schema: {
      type: 'object',
      properties: {
        slots: {
          type: 'object',
          properties: { identity: { type: 'string' }, pulse: { type: 'string' }, vocal: { type: 'string' }, players: { type: 'string' }, arc: { type: 'string' }, spectral: { type: 'string' } },
          required: ['identity', 'pulse', 'vocal', 'players', 'arc', 'spectral'],
        },
        style: { type: 'string' },
        exclude: { type: 'string' },
        rationale: { type: 'string' },
      },
      required: ['slots', 'style', 'exclude'],
    },
  });
  if (out?.style) out.style = scrubForbiddenStyle(out.style);
  if (out?.slots && typeof out.slots === 'object') {
    for (const k of Object.keys(out.slots)) out.slots[k] = scrubForbiddenStyle(out.slots[k]);
  }
  return out;
}

const LYRIC_SYSTEM = `You are a professional Egyptian (Cairene) lyricist and Suno v6 lyric engineer.
Craft: open with a concrete human micro-scene instead of clichés; each 4-line block is one connected thought with cause and effect; every pronoun has a clear referent; never twist natural Cairene grammar for a rhyme (negated present verbs with "ما" keep the final "ش"; participles are negated with "مش"); avoid 80s poetic clichés, Fusha particles (لم، لن، سوف) and trendy slang; 3–5 light words per line, singable in one breath; open, natural rhymes.
Suno formatting rules:
- Before each section, a compound English tag on its own line preceded by a blank line: [Section | Groove & Scoped Players | Vocal Delivery] — max 3 cues and under 10 words.
- Write the chorus out in full every time; never [Repeat Chorus].
- Parentheses ( ) are only for sung backing-vocal echoes, never for directions.
- Native Arabic script, one dialect throughout, numbers spelled out in letters.
- Selective tashkeel only: sukun on colloquial consonants and shadda where it sets the meter; never full tashkeel.
- 220–400 words total; place any [Instrumental Break | ...] before 75% of the song with no lines under it.
- End with an [Outro - ...] section followed by [End].
- No comma at the end of a line.`;

export function writeLyrics({ brief, dialect, structure, existing, signal }) {
  return callGemini({
    system: LYRIC_SYSTEM,
    input: `${existing ? `Polish and re-format these lyrics without changing their meaning or voice. Fix Suno formatting issues, add compound tags, apply selective tashkeel, spell out numbers:\n\n${existing}` : `Write a complete song.\nBrief: ${brief}\nDialect: ${dialect}\nStructure: ${structure}`}\n\nReturn only the lyrics with tags — no commentary.`,
    maxTokens: 6000,
    signal,
  });
}

export async function testKey() {
  const text = await callGemini({ system: 'Reply with the single word: ready', input: 'ping', maxTokens: 20 });
  return text.trim();
}
