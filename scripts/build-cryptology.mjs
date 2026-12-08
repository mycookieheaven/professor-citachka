#!/usr/bin/env node
/*
 * Compiles the authored Cryptology parts into src/lib/cryptology-course.ts.
 *
 * Refuses to write unless every lesson is complete, at or above the word floors,
 * carries all six depth fields, cites at least one reading, has a study sequence of
 * at least four steps, five professor notes at the long standard, and contains no
 * long dashes or non-ASCII characters. The standard is enforced here rather than
 * only stated in an authoring brief, so it keeps applying to every later revision.
 */
import {readFileSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';

const PARTS = ['part1.json', 'part2.json', 'part3.json', 'part4.json'];
const SCRATCH = join(homedir(), '.hermes', 'cache', 'scratch', 'crypto20');
const OUT = 'src/lib/cryptology-course.ts';

const DEPTH = ['definitions', 'mechanism', 'secondExample', 'mistake', 'application', 'summary'];
const KINDS = new Set(['key', 'fun', 'relevance', 'warning', 'practice']);
const LEVELS = [
  {title: 'Classical secrecy and the making of modern ciphers', from: 1, to: 10},
  {title: 'Public keys, attacks and the quantum adversary', from: 11, to: 20},
];

const words = (text) => String(text ?? '').trim().split(/\s+/).filter(Boolean).length;
/* Prose that arrives with a newline inside a sentence renders with a visible gap, and a
   raw control character is not the same fault as a typographic one. Normalise the whitespace
   so the length checks and the site both see one clean string. */
const clean = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();
const problems = [];

const lessons = [];
for (const part of PARTS) {
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(join(SCRATCH, part), 'utf8'));
  } catch (error) {
    problems.push(`${part}: cannot read (${error.message})`);
    continue;
  }
  const list = Array.isArray(parsed) ? parsed : parsed.lessons;
  if (!Array.isArray(list)) { problems.push(`${part}: no lessons array`); continue; }
  lessons.push(...list);
}

const seen = new Map();
for (const lesson of lessons) {
  /* Authors have written ids as both strings and numbers; normalise so the sort and
     the level split cannot fail on a type. */
  const id = String(lesson.id).padStart(2, '0');
  if (seen.has(id)) problems.push(`${id}: duplicate lesson id`);
  seen.set(id, {...lesson, id});
}
const ordered = [...seen.values()].sort((a, b) => a.id.localeCompare(b.id));

if (ordered.length !== 20) problems.push(`expected 20 lessons, found ${ordered.length}`);

for (const lesson of ordered) {
  const id = lesson.id;
  for (const key of ['title', 'explanation', 'example', 'question', 'answer', 'distractor', 'correction']) {
    if (!String(lesson[key] ?? '').trim()) problems.push(`${id}: missing ${key}`);
  }
  if (words(lesson.explanation) < 230) problems.push(`${id}: explanation ${words(lesson.explanation)} words, needs 230`);
  if (words(lesson.example) < 170) problems.push(`${id}: example ${words(lesson.example)} words, needs 170`);
  for (const key of DEPTH) {
    const value = lesson.depth?.[key];
    if (!String(value ?? '').trim()) problems.push(`${id}: missing depth.${key}`);
    else if (key === 'summary') {
      if (words(value) < 15) problems.push(`${id}: depth.summary says too little`);
      if (words(value) > 60) problems.push(`${id}: depth.summary runs past a summary`);
    } else if (words(value) < 40) problems.push(`${id}: depth.${key} only ${words(value)} words`);
  }
  const total = words(lesson.explanation) + words(lesson.example) +
    DEPTH.reduce((sum, key) => sum + words(lesson.depth?.[key]), 0);
  if (total < 900) problems.push(`${id}: ${total} instructional words, needs 900`);

  const readings = lesson.readings ?? [];
  if (!readings.length) problems.push(`${id}: cites nothing`);
  for (const reading of readings) {
    if (!/^https:\/\//.test(String(reading.url ?? ''))) problems.push(`${id}: reading is not https`);
    if (String(reading.note ?? '').trim().length < 40) problems.push(`${id}: reading note is a caption`);
  }

  const steps = lesson.visual?.steps ?? [];
  if (steps.length < 4) problems.push(`${id}: study sequence has ${steps.length} steps, needs 4`);
  if (!String(lesson.visual?.title ?? '').trim()) problems.push(`${id}: study sequence is untitled`);

  const tips = lesson.tips ?? [];
  if (tips.length !== 5) problems.push(`${id}: ${tips.length} professor notes, needs 5`);
  for (const tip of tips) {
    if (!KINDS.has(tip.kind)) problems.push(`${id}: note kind ${tip.kind}`);
    const length = String(tip.text ?? '').trim().length;
    if (length < 300 || length > 650) problems.push(`${id}: note is ${length} characters`);
  }

  for (const text of [lesson.title, lesson.explanation, lesson.example, lesson.question, lesson.answer,
    lesson.distractor, lesson.correction, ...Object.values(lesson.depth ?? {}),
    ...readings.flatMap((r) => [r.title, r.url, r.note]), ...tips.map((t) => t.text)]) {
    if (/[\u2013\u2014]/.test(String(text))) problems.push(`${id}: long dash`);
    /* Control characters are normalised away on emit, so only real typography is a fault here. */
    if (/[^\x09\x0A\x20-\x7E]/.test(String(text))) problems.push(`${id}: non-ASCII character`);
  }
}

if (problems.length) {
  console.error(`Refusing to write ${OUT}:`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

const normalized = ordered.map((lesson) => ({
  id: lesson.id,
  title: clean(lesson.title),
  explanation: clean(lesson.explanation),
  example: clean(lesson.example),
  question: clean(lesson.question),
  answer: clean(lesson.answer),
  distractor: clean(lesson.distractor),
  correction: clean(lesson.correction),
  depth: Object.fromEntries(DEPTH.map((key) => [key, clean(lesson.depth?.[key])])),
  readings: (lesson.readings ?? []).map((reading) => ({
    title: clean(reading.title), url: clean(reading.url), note: clean(reading.note),
  })),
  visual: {
    title: clean(lesson.visual?.title),
    description: clean(lesson.visual?.description),
    steps: (lesson.visual?.steps ?? []).map(clean),
  },
  tips: (lesson.tips ?? []).map((tip) => ({kind: tip.kind, text: clean(tip.text)})),
}));

const lessonSource = (lesson) => `  {
   id: ${JSON.stringify(lesson.id)},
   title: ${JSON.stringify(lesson.title)},
   explanation: ${JSON.stringify(lesson.explanation)},
   example: ${JSON.stringify(lesson.example)},
   question: ${JSON.stringify(lesson.question)},
   answer: ${JSON.stringify(lesson.answer)},
   distractor: ${JSON.stringify(lesson.distractor)},
   correction: ${JSON.stringify(lesson.correction)},
   depth: {
    definitions: ${JSON.stringify(lesson.depth.definitions)},
    mechanism: ${JSON.stringify(lesson.depth.mechanism)},
    secondExample: ${JSON.stringify(lesson.depth.secondExample)},
    mistake: ${JSON.stringify(lesson.depth.mistake)},
    application: ${JSON.stringify(lesson.depth.application)},
    summary: ${JSON.stringify(lesson.depth.summary)}
   },
   readings: ${JSON.stringify(lesson.readings)},
   visual: ${JSON.stringify(lesson.visual)},
   tips: ${JSON.stringify(lesson.tips)}
  }`;

const levels = LEVELS.map((level) => {
  const slice = normalized.filter((lesson) => {
    const n = Number(lesson.id);
    return n >= level.from && n <= level.to;
  });
  return ` {
  title: ${JSON.stringify(level.title)},
  lessons: [
${slice.map(lessonSource).join(',\n')}
  ]
 }`;
});

const source = `import type {LessonDepth} from './lesson-depth';
import type {ProfessorTip} from './lesson-extras';

/**
 * The Cryptology course: secrecy from substitution ciphers to the quantum threat.
 *
 * Generated from authored parts by scripts/build-cryptology.mjs. Edit the parts and
 * re-run the script rather than editing here, so the checks that a lesson is
 * complete, long enough and free of long dashes keep applying to every revision.
 */
export type CryptologyLesson = {
 id: string;
 title: string;
 explanation: string;
 example: string;
 question: string;
 answer: string;
 distractor: string;
 correction: string;
 depth: LessonDepth;
 readings: {title: string; url: string; note: string}[];
 visual: {title: string; description: string; steps: string[]};
 tips: ProfessorTip[];
};

export type CryptologyLevel = {title: string; lessons: CryptologyLesson[]};

export const cryptologyLevels: CryptologyLevel[] = [
${levels.join(',\n')}
];
`;

writeFileSync(OUT, source);
const totalWords = ordered.reduce((sum, lesson) => sum + words(lesson.explanation) + words(lesson.example) +
  DEPTH.reduce((s, key) => s + words(lesson.depth[key]), 0), 0);
console.log(`wrote ${OUT}: ${ordered.length} lessons, ${totalWords} instructional words`);
