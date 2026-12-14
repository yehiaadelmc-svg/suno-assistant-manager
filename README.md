# Suno Assistant Manager

A local-first, bilingual (**English / العربية RTL**) production desk for engineering **Suno v6** and **v6-wild** songs from initial idea to Studio 2.0 export and mastering.

Built around the **Suno AI Song Creation Algorithm** specification and an embedded **800-prompt producer library** (Volumes I & II across 40 genre families).

---

## Key Features

- **10-Step Closed-Loop Song Workspace (`#/songs`, `#/song/:id`)**
  - Manage multiple songs with vocal language, lyric profile (`Standard`, `Ballad`, `Hip-hop`), cultural route (`General`, `Arabic vocal · Western groove` Genre-Slot Firewall, `Authentic regional groove`), and production flags (`Saved Voice`, `Duet`, `Instrumental`, `Minus-one -1 bed`).
  - Automatic + manual tracking across the 10-step Suno v6 pipeline.
- **Style Box Engineer & Linter (`style`)**
  - Live v6 scoring against character budget (`385–650` sweet spot, `1,000` ceiling), semicolon-delimited 6-slot architecture, 5D vocal descriptors in the opening 120 characters, `3–5` player ceiling, Genre-Slot Firewall rhythm-leakage checks, negation stripping into `Exclude Styles`, Saved Voice gender/register conflict warnings, and the v6 spectral compensation clause.
  - Interactive **6-Slot Composer** with one-click phrase chips and one-click auto-fixes.
- **Lyrics & Compound Meta-Tag Linter (`lyrics`)**
  - Enforces compound English section headers (`[Section | Groove & Scoped Players | Vocal Delivery]` — max 3 cues, under 10 words), prosody word budgets, instrumental solo placement before the 75% mark, `[End]` lock, mirrored verse syllable balance, line-end comma cleanup, Arabizi & unspelled-digit detection, and **selective Arabic tashkeel** (keeping only *sukun* `ْ` and *shadda* `ّ` so colloquial delivery does not drift into stiff MSA).
- **Settings Advisor (`settings`)**
  - Maps your goal (`Final master`, `Prosody draft`, `Genre-transfer cover`, `Wild → v6 relay`, `Saved Voice`, `Minus-one -1 bed`, `Duet`, `Experimental hybrid`) and sound family to exact model routing (`v6`, `v6-wild`, `v6-mini`, `Custom Model`), `Variety = Off (0)`, `Max Mode` ROI gating, `Custom Duration`, and recommended `Style Influence` / `Weirdness` / `Audio Influence` slider bands.
- **Takes Log & Diagnostic Playbook (`takes`, `#/playbook`)**
  - Log paired A/B renders with Suno track links/UUIDs, star ratings, verdicts (`Keep`, `Candidate`, `Surgery`, `Discard`), settings snapshots, and symptom-to-prescription fixes (`Replace Section` + dot-trick, `Re-cover`, `Same-Song Mashup`, `Remaster`).
  - Derivative Tool Finder, model & plan reference tables, and persistent Studio 2.0 export + `-14.0 LUFS / -1.0 dBTP` mastering checklist.
- **Paste Pack (`pack`)**
  - Pre-flight readiness check, one-click copy blocks for `Song Title`, `Style of Music`, `Exclude Styles`, and `Lyrics`, interactive Custom Mode checklist, press ritual, and `.txt` / `.json` export.
- **800-Prompt Producer Library (`#/library`)**
  - Instant search, collection filters (Vol. I, Vol. II, Favorites), and 40 genre families with producer notes and recommended `Exclude Styles`.
- **Credits & Render-Window Clock (`#/credits`)**
  - Monthly credit and download runway gauges, live 24-hour low-load render clock (`06:00–11:00 UTC` / `09:00–14:00 Kuwait`), attempt cost calculator, and credit ledger.
- **Optional Gemini AI Copilot (`#/settings`)**
  - Drafts Style Box briefs and Egyptian/Arabic or English lyrics directly from the browser using your own Gemini API key (`gemini-4-hydrogen` default). All deterministic linters, library prompts, and advisors work 100% offline without an API key.

---

## Tech Stack

- **HTML5 + Vanilla ES Modules + Vanilla CSS** (`index.css`, `components.css`, `views.css` — zero CSS frameworks)
- **Vite 8** with route-level code splitting and on-demand library chunking
- **100% Local-First Persistence** in `localStorage` (`sam.v1`) with full JSON backup export/import

---

## Live Website & Mobile Install (PWA)

- **Live App**: https://yehiaadelmc-svg.github.io/suno-assistant-manager/
- **Install as an App**: Open the live link in Safari (iOS) or Chrome (Android / Desktop) and choose **Add to Home Screen** / **Install App** for a standalone studio window.

---

## Development

```bash
npm install
npm run dev
```

Run unit tests and build the production bundle:

```bash
npm test
npm run build
npm run preview
```

Regenerate `src/data/prompts.json` from exported Markdown prompt volumes (optional):

```bash
python3 scripts/parse_prompts.py
```

---

## Privacy & API Key Note

All songs, takes, favorites, mastering progress, and credit ledger entries stay in your browser's `localStorage`. If you enable the optional Gemini AI copilot in **Settings**, your Gemini API key defaults to tab-scoped `sessionStorage` (or separate `localStorage` only when you enable **Remember key on this device**), is sent directly to `generativelanguage.googleapis.com`, and is never included in exported JSON backups.
