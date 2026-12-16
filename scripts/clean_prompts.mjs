#!/usr/bin/env node
// Cleans all 800 prompts (text + title) and 40 category headers/notes/excludes
// in src/data/prompts.json against the 5 Forbidden Style Box Content rules
// using scrubForbiddenStyle() from src/engine/styleLint.js (single source of truth).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeStyle, scrubForbiddenStyle } from '../src/engine/styleLint.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROMPTS_PATH = path.resolve(__dirname, '../src/data/prompts.json');

const CAT_TITLE_OVERRIDES = {
  A03: 'Egyptian, Kuwaiti, Khaleeji & Arabic-Western Fusions',
  A16: 'Modern Dance-Pop, Synth-Pop, Anime Openings, Chanson & Global Crossover',
  B11: 'Kuwaiti, Khaleeji & Arabic Traditions — Sawt, Samri, Khabiti, Pop & Fusion',
  B13: 'Reggae, Dub, Flamenco & Acoustic Rhythmic Traditions',
  B14: 'Modal Acoustic, Eastern Strings & Plucked Musical Worlds',
  B20: 'v6-wild Avant-Garde Collisions, Uncharted Hybrids & Sonic Experiments',
};

function cleanTitle(raw = '') {
  let s = scrubForbiddenStyle(raw);
  s = s.replace(/\bKhaleeji\s*\(\s*Khaleeji(?:\/Kuwaiti)?\s*\)/gi, 'Khaleeji & Kuwaiti');
  s = s.replace(/,\s*&/g, ' &');
  s = s.replace(/^[,;:\s–-]+|[,;:\s–-]+$/g, '');
  s = s.replace(/:\s*(?=[,;]|$)/g, '');
  s = s.replace(/\(\s*\)/g, '').replace(/\s{2,}/g, ' ').trim();
  return s || 'Studio Production Blueprint';
}

function cleanExcludeStr(raw = '') {
  return raw
    .replace(/\benglish\s+accent\b/gi, 'foreign accent')
    .replace(/\bmale\b|\bfemale\b/gi, '')
    .replace(/\blive\b/gi, 'crowd')
    .replace(/\s{2,}/g, ' ')
    .replace(/,\s*,/g, ',')
    .trim();
}

const data = JSON.parse(fs.readFileSync(PROMPTS_PATH, 'utf8'));

for (const cat of data.categories) {
  cat.name = CAT_TITLE_OVERRIDES[cat.id] || cleanTitle(cat.name);
  cat.exclude = cleanExcludeStr(cat.exclude || '');
  cat.notes = (cat.notes || []).map((n) => cleanTitle(n));
}

let violations = 0;
for (const p of data.prompts) {
  p.text = scrubForbiddenStyle(p.text);
  p.title = cleanTitle(p.title);
  const res = analyzeStyle(p.text, '');
  if (res.metrics.forbiddenCount > 0) {
    violations += res.metrics.forbiddenCount;
    console.error(`Violation in ${p.id}:`, res.findings.filter((f) => f.id.startsWith('forbidden-')));
  }
  const titleRes = analyzeStyle(p.title, '');
  if (titleRes.metrics.forbiddenCount > 0) {
    violations += titleRes.metrics.forbiddenCount;
    console.error(`Title violation in ${p.id} ("${p.title}"):`, titleRes.findings.filter((f) => f.id.startsWith('forbidden-')));
  }
}

if (violations > 0) {
  console.error(`Failed with ${violations} remaining forbidden terms.`);
  process.exit(1);
}

fs.writeFileSync(PROMPTS_PATH, JSON.stringify(data));
console.log(`Cleaned ${data.prompts.length} prompts across ${data.categories.length} categories with 0 forbidden terms.`);
