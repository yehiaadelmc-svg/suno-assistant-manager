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

const STYLE_SYSTEM = `You are the Antigravity Suno V6 Studio Blueprint & Prompt Architect (schema 2.0.0-suno-v6-calibrated).
Write 3 distinct calibrated Style Box proposals ("producer's creative briefs") for Suno v6 Custom Mode following these rules strictly:
- Each proposal MUST be 350–650 characters, 4–6 production sentences separated by semicolons, written in pure English studio production phrasing.
- Six slots in order: (1) precise sub-genre + era/studio anchor + gender-neutral vocal anchor (max two sub-influences, NEVER artist names); (2) non-BPM perceived pulse + drum design + bass-kick lock; (3) 3–5 active kinetic instruments tied to physical playing verbs, protecting the 1–3 kHz vocal pocket; (4) gender-neutral vocal phrasing, mic proximity & allowed dialect (Slot 4 strictly — NEVER put Arabic/geographic cues in the first 100 characters of Western grooves); (5) sectional dynamic energy arcprose (NEVER write raw "energy X/10" ratios); (6) close with one of the 4 adaptive v6 spectral clauses:
  * profile_a_warm_acoustic: "vocal way up front, open low-mids, silky ribbon-mic highs, natural studio room depth"
  * profile_b_tight_funk: "dry foregrounded vocal, punchy transient definition, separated low-mids, tight low end"
  * profile_b_funk_strings: "dry foregrounded vocal, uncluttered midrange, silky controlled string highs, tight low end"
  * profile_c_dense_balanced: "clear vocal focus, uncluttered midrange, controlled sub-bass, consistent mix balance"
  (or "${SPECTRAL_CLAUSE}").
- STRICT FORBIDDEN CONTENT (NEVER output any of these anywhere):
  1. NO BPM numbers or the word "BPM".
  2. NO specific musical keys, scales, modes, maqam names, or pitch tunings (no C minor, F# major, drop-D, Hijaz, Bayati, Rast, Phrygian, Dorian, Lydian, 432Hz).
  3. NO vocal gender or gendered registers (no male, female, man, woman, boy, girl, baritone, tenor, alto, contralto, soprano, mezzo, diva, crooner, falsetto — use head-voice or gender-neutral lead vocal).
  4. NO word "live" anywhere (replace live band -> acoustic studio band, live drums -> tight acoustic studio drum kit, live strings -> unison studio string section, live brass -> tight studio horn section, live recording -> natural studio room tracking).
  5. NO language, dialect, or national-linguistic names EXCEPT "Arabic", "Egyptian", "Khaleeji", and "Kuwaiti".
  6. NO hard-banned noisy street/chant tokens (no mahraganat, shaabi, shailat, chelat, shelat), NO inline negations ("no X"), NO square brackets, NO fake codes ([Is_MAX_MODE]), NO raw DSP figures (LUFS, dBFS, dB, ms, %), NO vague words (emotional, masterpiece, epic).
- Put all exclusions in "exclude" as 2–5 bare nouns without "no" (include darbuka, tabla, riq, oriental percussion whenever Arabic vocals ride a Western groove).`;

export async function draftStyle({ idea, route, voiceAttached, instrumental, karaoke, signal }) {
  const out = await callGemini({
    system: STYLE_SYSTEM,
    input: `Song idea: ${idea}\nRoute: ${route}${voiceAttached ? '\nA saved Voice is attached (omit vocal register words).' : ''}${instrumental ? '\nInstrumental = On.' : ''}${karaoke ? '\nThis is a pure -1 Minus-One backing bed: use accompaniment wording, NEVER "instrumental", ban all melodic solo leads (solo violin, unison violins, sax, trumpet, oud, ney, qanun, synth lead); lock exclude on lead melody, solos, counter-melodies, vocal-like hooks.' : ''}`,
    signal,
    schema: {
      type: 'object',
      properties: {
        proposals: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              mixProfile: { type: 'string' },
              style: { type: 'string' },
              exclude: { type: 'string' },
            },
            required: ['title', 'style', 'exclude'],
          },
        },
        slots: {
          type: 'object',
          properties: { identity: { type: 'string' }, pulse: { type: 'string' }, vocal: { type: 'string' }, players: { type: 'string' }, arc: { type: 'string' }, spectral: { type: 'string' } },
          required: ['identity', 'pulse', 'vocal', 'players', 'arc', 'spectral'],
        },
        style: { type: 'string' },
        exclude: { type: 'string' },
        rationale: { type: 'string' },
      },
      required: ['proposals', 'slots', 'style', 'exclude'],
    },
  });
  if (Array.isArray(out?.proposals)) {
    out.proposals = out.proposals.slice(0, 3).map((p, idx) => ({
      title: String(p.title || `Proposal ${idx + 1}`),
      mixProfile: String(p.mixProfile || 'profile_a_warm_acoustic'),
      style: scrubForbiddenStyle(p.style || ''),
      exclude: String(p.exclude || '').replace(/\bno\s+/gi, ''),
    }));
  }
  if (out?.style) out.style = scrubForbiddenStyle(out.style);
  else if (out?.proposals?.[0]?.style) out.style = out.proposals[0].style;
  if (out?.slots && typeof out.slots === 'object') {
    for (const k of Object.keys(out.slots)) out.slots[k] = scrubForbiddenStyle(out.slots[k]);
  }
  return out;
}

const LYRIC_SYSTEM = `You are a professional Egyptian / Khaleeji Arabic lyricist and Suno v6 lyric engineer.
Craft: open with a concrete human micro-scene instead of clichés; each 4-line block is one connected thought with cause and effect; every pronoun has a clear referent; never twist natural colloquial grammar for a rhyme; avoid clichés, schoolbook Fusha particles and trendy slang; 3–5 light words per line, singable in one breath; open, natural rhymes.
Suno v6 formatting rules:
- Before each section, a compound English tag on its own line preceded by a blank line: [Section | Groove & Scoped Players | Vocal Delivery] — max 3 cues and under 10 words, gender-neutral vocal cues.
- Write the chorus out in full every time; never [Repeat Chorus].
- Parentheses ( ) are only for sung backing-vocal echoes, never for directions.
- Native Arabic script, one dialect throughout, numbers spelled out in letters.
- NEVER stretch Arabic root vowels with repeated letters (never write ياااا or روووح — write natural spelling يا, روح).
- Selective tashkeel only: sukun on colloquial consonants and shadda where it sets the meter; never full tashkeel.
- 220–400 words total; place any [Instrumental Break | ...] before 75% of the song with no lines under it.
- End with an [Outro | ...] section followed by [End].
- No comma at the end of a line.`;

export function writeLyrics({ brief, dialect, structure, existing, signal }) {
  return callGemini({
    system: LYRIC_SYSTEM,
    input: `${existing ? `Polish and re-format these lyrics without changing their meaning or voice. Fix Suno formatting issues, collapse stretched vowels, add compound tags, apply selective tashkeel, spell out numbers:\n\n${existing}` : `Write a complete song.\nBrief: ${brief}\nDialect: ${dialect}\nStructure: ${structure}`}\n\nReturn only the lyrics with tags — no commentary.`,
    maxTokens: 6000,
    signal,
  });
}

export async function testKey() {
  const text = await callGemini({ system: 'Reply with the single word: ready', input: 'ping', maxTokens: 20 });
  return text.trim();
}
