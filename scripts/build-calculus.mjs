#!/usr/bin/env node
/**
 * Assemble the Calculus course from the authored part files.
 *
 * Lessons are authored as JSON in a scratch directory, one part per block of
 * lessons, so several authors can work at once without editing the same file and
 * without leaving the repository in a state that cannot build. This turns those
 * parts into one typed module, sorted by lesson id, and refuses to write anything
 * if a lesson is missing, duplicated, or thinner than the course standard.
 *
 * Usage:
 *   node scripts/build-calculus.mjs [--dir <path to parts>]
 */
import {existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const args = process.argv.slice(2);
const dirFlag = args.indexOf('--dir');
const PARTS = dirFlag >= 0 ? resolve(args[dirFlag + 1]) : resolve(process.env.HOME, '.hermes/cache/scratch/calculus');
const TARGET = resolve('src/lib/calculus-course.ts');

const REQUIRED = ['id', 'title', 'explanation', 'example', 'question', 'answer', 'distractor', 'correction'];
const DEPTH = ['definitions', 'mechanism', 'secondExample', 'mistake', 'application', 'summary'];
const KINDS = new Set(['key', 'fun', 'relevance', 'warning']);
const LESSON_TOTAL = 20;
const MIN_WORDS = 600;

const words = (text) => String(text ?? '').trim().split(/\s+/).filter(Boolean).length;

if (!existsSync(PARTS)) {
  console.error(`No authored parts at ${PARTS}`);
  process.exit(1);
}

const seen = new Map();
const problems = [];

for (const file of readdirSync(PARTS).filter((name) => name.endsWith('.json')).sort()) {
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(resolve(PARTS, file), 'utf8'));
  } catch (error) {
    problems.push(`${file}: not valid JSON (${error.message})`);
    continue;
  }
  const lessons = Array.isArray(parsed) ? parsed : parsed.lessons;
  if (!Array.isArray(lessons)) {
    problems.push(`${file}: expected an array or {lessons: [...]}`);
    continue;
  }
  for (const lesson of lessons) {
    const id = String(lesson.id ?? '').trim();
    if (!/^\d{2}$/.test(id)) problems.push(`${file}: lesson id ${JSON.stringify(lesson.id)} is not two digits`);
    if (seen.has(id)) problems.push(`lesson ${id} appears twice`);
    for (const key of REQUIRED) {
      if (!String(lesson[key] ?? '').trim()) problems.push(`${id}: missing ${key}`);
    }
    if (lesson.answer && lesson.answer === lesson.distractor) problems.push(`${id}: answer equals distractor`);
    for (const key of DEPTH) {
      if (!String(lesson.depth?.[key] ?? '').trim()) problems.push(`${id}: missing depth.${key}`);
    }
    const total = words(lesson.explanation) + words(lesson.example) + DEPTH.reduce((sum, key) => sum + words(lesson.depth?.[key]), 0);
    if (total < MIN_WORDS) problems.push(`${id}: ${total} instructional words, needs ${MIN_WORDS}`);
    for (const text of [lesson.title, lesson.explanation, lesson.example, lesson.question, lesson.answer, lesson.distractor, lesson.correction, ...Object.values(lesson.depth ?? {}), ...(lesson.tips ?? []).map((tip) => tip.text)]) {
      if (/[\u2013\u2014]/.test(String(text ?? ''))) problems.push(`${id}: contains an en or em dash`);
    }
    for (const tip of lesson.tips ?? []) {
      if (!KINDS.has(tip.kind)) problems.push(`${id}: tip kind ${JSON.stringify(tip.kind)} is not allowed`);
      if (String(tip.text ?? '').trim().length < 280) problems.push(`${id}: tip is shorter than 280 characters`);
    }
    /* Normalise here rather than at the sort: an author writing 1 instead of "01"
       would otherwise pass every check and then crash the sort, and the crash
       would look like a bug in the script rather than a defect in the lesson. */
    seen.set(id, {...lesson, id});
  }
}

for (let n = 1; n <= LESSON_TOTAL; n += 1) {
  const id = String(n).padStart(2, '0');
  if (!seen.has(id)) problems.push(`lesson ${id} is missing`);
}

if (problems.length) {
  console.error(`Refusing to write. ${problems.length} problem(s):`);
  for (const problem of problems.slice(0, 60)) console.error(`  ${problem}`);
  if (problems.length > 60) console.error(`  ...and ${problems.length - 60} more`);
  process.exit(1);
}

const ordered = [...seen.values()].sort((a, b) => a.id.localeCompare(b.id));
const body = ordered
  .map((lesson) => {
    const tipLines = (lesson.tips ?? [])
      .map((tip) => `    {kind: '${tip.kind}', text: ${JSON.stringify(tip.text)}},`)
      .join('\n');
    const visual = lesson.visual
      ? `\n  visual: {title: ${JSON.stringify(lesson.visual.title)}, description: ${JSON.stringify(lesson.visual.description)}, steps: ${JSON.stringify(lesson.visual.steps)}},`
      : '';
    const readings = lesson.readings?.length
      ? `\n  readings: ${JSON.stringify(lesson.readings)},`
      : '';
    return `  {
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
  },${readings}${visual}
  tips: [
${tipLines}
  ]
 }`;
  })
  .join(',\n');

const header = `import type {LessonDepth} from './lesson-depth';
import type {ProfessorTip} from './lesson-extras';

/**
 * The Calculus course, taught from first principles.
 *
 * Generated from authored parts by scripts/build-calculus.mjs. Edit the parts and
 * re-run the script rather than editing here, so the checks that a lesson is
 * complete, long enough and free of long dashes keep applying to every revision.
 */
export type CalculusLesson = {
 id: string;
 title: string;
 explanation: string;
 example: string;
 question: string;
 answer: string;
 distractor: string;
 correction: string;
 depth: LessonDepth;
 readings?: {title: string; url: string; note: string}[];
 visual?: {title: string; description: string; steps: string[]};
 tips: ProfessorTip[];
};

export const calculusLessons: CalculusLesson[] = [
${body}
];

/** Two levels of ten, matching how every other course on the site is shaped. */
export const calculusLevels: {title: string; lessons: CalculusLesson[]}[] = [
 {title: 'Rates of change and the derivative', lessons: calculusLessons.slice(0, 10)},
 {title: 'Rules, shape and accumulation', lessons: calculusLessons.slice(10, 20)},
];
`;

writeFileSync(TARGET, header);
console.log(`Wrote ${TARGET} with ${ordered.length} lessons, ${ordered.reduce((sum, l) => sum + (l.tips?.length ?? 0), 0)} notes.`);
