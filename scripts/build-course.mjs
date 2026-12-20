#!/usr/bin/env node
/*
 * Compiles authored lesson parts into src/lib/<subject>-course.ts for the
 * courses that are written as teach-yourself modules (Python, C++, Unix, Linux,
 * Pharmacology), the same shape as calculus-course.ts and cryptology-course.ts.
 *
 * Usage:
 *   node scripts/build-course.mjs python          write src/lib/python-course.ts
 *   node scripts/build-course.mjs --check python  validate only, write nothing
 *   node scripts/build-course.mjs --check         validate every configured course
 *   node scripts/build-course.mjs                 build every configured course
 *
 * Parts live outside the repository, one JSON file per authoring batch, in
 *   ~/.hermes/profiles/citachka-ai/cache/scratch/course-parts/<subject>/
 * Each file holds a JSON array of lesson objects (or {"lessons": [...]}).
 *
 * Refuses to write unless every lesson is complete, at or above the word floors,
 * carries all six depth fields, cites at least one reading, has a study sequence of
 * at least four steps, five professor notes in the long standard, and contains no
 * long dashes or non-ASCII characters. The floor is a college lesson, not an
 * outline: explanation 250 words, worked example 180 words, 1000 instructional
 * words in all, and five notes of 300 to 650 characters each.
 */
import {readdirSync, readFileSync, writeFileSync, existsSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';

const PARTS_ROOT = join(homedir(), '.hermes', 'profiles', 'citachka-ai', 'cache', 'scratch', 'course-parts');

export const COURSES = {
  python: {
    typePrefix: 'Python',
    exportName: 'pythonLevels',
    out: 'src/lib/python-course.ts',
    summary: 'The Python course: values, control flow and functions, then objects, modules and working programs.',
    levels: [
      {title: 'Values, control flow and functions', from: 1, to: 10},
      {title: 'Objects, modules and working programs', from: 11, to: 20},
    ],
  },
  cpp: {
    typePrefix: 'Cpp',
    exportName: 'cppLevels',
    out: 'src/lib/cpp-course.ts',
    summary: 'The C++ course: from the first compile through references, classes, templates and the standard library.',
    levels: [
      {title: 'From source to executable', from: 1, to: 10},
      {title: 'Classes, templates and the standard library', from: 11, to: 20},
    ],
  },
  unix: {
    typePrefix: 'Unix',
    exportName: 'unixLevels',
    out: 'src/lib/unix-course.ts',
    summary: 'The Unix course: the filesystem model, processes, pipes and the shell, then text tools and automation.',
    levels: [
      {title: 'The Unix model', from: 1, to: 10},
      {title: 'Text, tools and automation', from: 11, to: 20},
    ],
  },
  linux: {
    typePrefix: 'Linux',
    exportName: 'linuxLevels',
    out: 'src/lib/linux-course.ts',
    summary: 'The Linux course: kernel, boot, filesystem, packages and systemd, then running a real Linux system.',
    levels: [
      {title: 'How Linux works', from: 1, to: 10},
      {title: 'Running a Linux system', from: 11, to: 20},
    ],
  },
  pharmacology: {
    typePrefix: 'Pharmacology',
    exportName: 'pharmacologyLevels',
    out: 'src/lib/pharmacology-course.ts',
    summary: 'The Pharmacology course: how drugs move through the body and act on it, then system drugs, safety and monitoring.',
    levels: [
      {title: 'How drugs move and work', from: 1, to: 10},
      {title: 'Drugs in practice and safety', from: 11, to: 20},
    ],
  },
};

const DEPTH = ['definitions', 'mechanism', 'secondExample', 'mistake', 'application', 'summary'];
const KINDS = new Set(['key', 'fun', 'relevance', 'warning', 'practice']);
const LESSON_FIELDS = ['title', 'explanation', 'example', 'question', 'answer', 'distractor', 'correction'];

const words = (text) => String(text ?? '').trim().split(/\s+/).filter(Boolean).length;
/* Prose that arrives with a newline inside a sentence renders with a visible gap, and a
   raw control character is not the same fault as a typographic one. Normalise the whitespace
   so the length checks and the site both see one clean string. */
const clean = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();

export function loadParts(subject) {
  const dir = join(PARTS_ROOT, subject);
  if (!existsSync(dir)) return {lessons: [], problems: [`${subject}: no parts directory at ${dir}`]};
  const files = readdirSync(dir).filter((name) => name.endsWith('.json')).sort();
  const lessons = [];
  const problems = [];
  if (!files.length) problems.push(`${subject}: no JSON part files in ${dir}`);
  for (const file of files) {
    let parsed;
    try {
      parsed = JSON.parse(readFileSync(join(dir, file), 'utf8'));
    } catch (error) {
      problems.push(`${subject}/${file}: cannot parse (${error.message})`);
      continue;
    }
    const list = Array.isArray(parsed) ? parsed : parsed.lessons;
    if (!Array.isArray(list)) { problems.push(`${subject}/${file}: no lessons array`); continue; }
    lessons.push(...list);
  }
  return {lessons, problems};
}

export function validateCourse(subject, config) {
  const {lessons, problems} = loadParts(subject);
  const seen = new Map();
  for (const raw of lessons) {
    const id = String(raw?.id ?? '').padStart(2, '0');
    if (seen.has(id)) problems.push(`${id}: duplicate lesson id`);
    seen.set(id, {...raw, id});
  }
  const ordered = [...seen.values()].sort((a, b) => a.id.localeCompare(b.id));
  const expected = config.levels.reduce((sum, level) => sum + level.to - level.from + 1, 0);
  if (ordered.length !== expected) problems.push(`expected ${expected} lessons, found ${ordered.length}`);

  for (const id of Object.keys(seen)) {
    if (!/^\d{2}$/.test(id)) problems.push(`${id}: id must be two digits`);
  }

  for (const lesson of ordered) {
    const id = lesson.id;
    for (const key of LESSON_FIELDS) {
      if (!String(lesson[key] ?? '').trim()) problems.push(`${id}: missing ${key}`);
    }
    if (String(lesson.answer ?? '') === String(lesson.distractor ?? '') && String(lesson.answer ?? '').trim()) {
      problems.push(`${id}: answer and distractor are identical`);
    }
    if (words(lesson.explanation) < 250) problems.push(`${id}: explanation ${words(lesson.explanation)} words, needs 250`);
    if (words(lesson.example) < 180) problems.push(`${id}: example ${words(lesson.example)} words, needs 180`);
    for (const key of DEPTH) {
      const value = lesson.depth?.[key];
      if (!String(value ?? '').trim()) problems.push(`${id}: missing depth.${key}`);
      else if (key === 'summary') {
        if (words(value) < 15) problems.push(`${id}: depth.summary says too little`);
        if (words(value) > 60) problems.push(`${id}: depth.summary runs past a summary`);
      } else if (words(value) < 45) problems.push(`${id}: depth.${key} only ${words(value)} words, needs 45`);
    }
    const total = words(lesson.explanation) + words(lesson.example) +
      DEPTH.reduce((sum, key) => sum + words(lesson.depth?.[key]), 0);
    if (total < 1000) problems.push(`${id}: ${total} instructional words, needs 1000`);

    const readings = lesson.readings ?? [];
    if (!Array.isArray(readings) || readings.length < 1) problems.push(`${id}: cites nothing`);
    for (const reading of Array.isArray(readings) ? readings : []) {
      if (!/^https:\/\/\S+$/.test(String(reading?.url ?? ''))) problems.push(`${id}: reading is not https`);
      if (!String(reading?.title ?? '').trim()) problems.push(`${id}: reading has no title`);
      if (String(reading?.note ?? '').trim().length < 40) problems.push(`${id}: reading note is a caption`);
    }
    if (Array.isArray(readings) && readings.length > 3) problems.push(`${id}: more than three readings`);

    const steps = lesson.visual?.steps ?? [];
    if (!Array.isArray(steps) || steps.length < 4) problems.push(`${id}: study sequence has ${steps?.length ?? 0} steps, needs 4`);
    if (!String(lesson.visual?.title ?? '').trim()) problems.push(`${id}: study sequence is untitled`);
    if (!String(lesson.visual?.description ?? '').trim()) problems.push(`${id}: study sequence is undescribed`);
    for (const step of Array.isArray(steps) ? steps : []) {
      if (!String(step ?? '').trim()) problems.push(`${id}: empty study step`);
    }

    const tips = lesson.tips ?? [];
    if (!Array.isArray(tips) || tips.length !== 5) problems.push(`${id}: ${tips?.length ?? 0} professor notes, needs 5`);
    for (const tip of Array.isArray(tips) ? tips : []) {
      if (!KINDS.has(tip?.kind)) problems.push(`${id}: note kind ${tip?.kind}`);
      const length = String(tip?.text ?? '').trim().length;
      if (length < 300 || length > 650) problems.push(`${id}: note is ${length} characters, needs 300 to 650`);
    }

    const texts = [
      lesson.title, lesson.explanation, lesson.example, lesson.question, lesson.answer,
      lesson.distractor, lesson.correction, ...Object.values(lesson.depth ?? {}),
      ...(Array.isArray(readings) ? readings.flatMap((r) => [r?.title, r?.url, r?.note]) : []),
      lesson.visual?.title, lesson.visual?.description,
      ...(Array.isArray(steps) ? steps : []),
      ...(Array.isArray(tips) ? tips.map((t) => t?.text) : []),
    ];
    for (const text of texts) {
      if (/[\u2013\u2014]/.test(String(text ?? ''))) problems.push(`${id}: long dash`);
      if (/[^\x09\x0A\x20-\x7E]/.test(String(text ?? ''))) problems.push(`${id}: non-ASCII character`);
    }
  }

  return {ordered, problems};
}

function lessonSource(lesson) {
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
   },
   readings: ${JSON.stringify(lesson.readings)},
   visual: ${JSON.stringify(lesson.visual)},
   tips: ${JSON.stringify(lesson.tips)}
  }`;
}

export function buildCourse(subject, {write = true} = {}) {
  const config = COURSES[subject];
  if (!config) throw new Error(`unknown course ${subject}`);
  const {ordered, problems} = validateCourse(subject, config);
  if (problems.length) {
    console.error(`Refusing to write ${config.out} (${problems.length} problems):`);
    for (const problem of problems) console.error(`  ${problem}`);
    return {ok: false, problems};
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
    depth: Object.fromEntries(DEPTH.map((key) => [key, clean(lesson.depth[key])])),
    readings: lesson.readings.map((reading) => ({
      title: clean(reading.title), url: clean(reading.url), note: clean(reading.note),
    })),
    visual: {
      title: clean(lesson.visual.title),
      description: clean(lesson.visual.description),
      steps: lesson.visual.steps.map(clean),
    },
    tips: lesson.tips.map((tip) => ({kind: tip.kind, text: clean(tip.text)})),
  }));

  const {typePrefix, exportName, levels: levelSpec} = config;
  const levels = levelSpec.map((level) => {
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
 * ${config.summary}
 *
 * Generated from authored parts by scripts/build-course.mjs. Edit the parts and
 * re-run the script rather than editing here, so the checks that a lesson is
 * complete, long enough and free of long dashes keep applying to every revision.
 */
export type ${typePrefix}Lesson = {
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

export type ${typePrefix}Level = {title: string; lessons: ${typePrefix}Lesson[]};

export const ${exportName}: ${typePrefix}Level[] = [
${levels.join(',\n')}
];
`;

  if (write) writeFileSync(config.out, source);
  const totalWords = normalized.reduce((sum, lesson) => sum + words(lesson.explanation) + words(lesson.example) +
    DEPTH.reduce((s, key) => s + words(lesson.depth[key]), 0), 0);
  const message = `${config.out}: ${normalized.length} lessons, ${totalWords} instructional words`;
  console.log(write ? `wrote ${message}` : `OK (not written) ${message}`);
  return {ok: true, problems: [], lessons: normalized, totalWords};
}

const isMain = process.argv[1] && process.argv[1].endsWith('build-course.mjs');
if (isMain) {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const names = args.filter((arg) => !arg.startsWith('--'));
  const subjects = names.length ? names : Object.keys(COURSES);
  let failed = false;
  for (const subject of subjects) {
    const result = buildCourse(subject, {write: !checkOnly});
    if (!result.ok) failed = true;
  }
  process.exit(failed ? 1 : 0);
}
