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
 * Parts live outside the repository in
 *   ~/.hermes/profiles/citachka-ai/cache/scratch/course-parts-v2/<subject>/
 * One JSON file per lesson (a single lesson object) or per batch (an array, or an
 * object with a lessons array). Every file in the folder is read and merged.
 *
 * The expert standard is enforced here rather than only stated in an authoring brief:
 * a college lecture of 700+ words, a 450+ word worked example, six depth sections,
 * three self-check questions with worked answers, a six-note professor layer, a
 * narration script of 170+ words, 1,900 instructional words in all, and no long
 * dashes or non-ASCII characters. Refuses to write unless every lesson passes.
 */
import {readdirSync, readFileSync, writeFileSync, existsSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';

const PARTS_ROOT = join(homedir(), '.hermes', 'profiles', 'citachka-ai', 'cache', 'scratch', 'course-parts-v2');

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
  c: {
    typePrefix: 'C',
    exportName: 'cLevels',
    out: 'src/lib/c-course.ts',
    summary: 'The C course: the language, the memory model and the machine, then memory management, files and portable programs.',
    levels: [
      {title: 'The C language and the memory model', from: 1, to: 10},
      {title: 'Memory, systems and robust programs', from: 11, to: 20},
    ],
  },
  java: {
    typePrefix: 'Java',
    exportName: 'javaLevels',
    out: 'src/lib/java-course.ts',
    summary: 'The Java course: the JVM, types and control flow, then classes, interfaces, collections, streams and concurrency.',
    levels: [
      {title: 'Java fundamentals and the JVM', from: 1, to: 10},
      {title: 'Objects, collections and the Java library', from: 11, to: 20},
    ],
  },
  javascript: {
    typePrefix: 'JavaScript',
    exportName: 'javascriptLevels',
    out: 'src/lib/javascript-course.ts',
    summary: 'The JavaScript course: values, functions and the browser, then the DOM, events, promises and a small web app.',
    levels: [
      {title: 'JavaScript on the web and in Node', from: 1, to: 10},
      {title: 'Applications, async and the browser', from: 11, to: 20},
    ],
  },
  sql: {
    typePrefix: 'Sql',
    exportName: 'sqlLevels',
    out: 'src/lib/sql-course.ts',
    summary: 'The SQL course: querying relational data with SELECT, joins and aggregates, then design, transactions and real schemas.',
    levels: [
      {title: 'Querying relational data', from: 1, to: 10},
      {title: 'Design, changes and real schemas', from: 11, to: 20},
    ],
  },
  rust: {
    typePrefix: 'Rust',
    exportName: 'rustLevels',
    out: 'src/lib/rust-course.ts',
    summary: 'The Rust course: ownership, borrowing and enums, then traits, lifetimes, smart pointers, threads and async.',
    levels: [
      {title: 'Rust\'s core ideas', from: 1, to: 10},
      {title: 'Traits, lifetimes and real programs', from: 11, to: 20},
    ],
  },
  go: {
    typePrefix: 'Go',
    exportName: 'goLevels',
    out: 'src/lib/go-course.ts',
    summary: 'The Go course: the toolchain, interfaces and slices, then goroutines, channels, HTTP services and testing.',
    levels: [
      {title: 'Go\'s foundations', from: 1, to: 10},
      {title: 'Concurrency, services and testing', from: 11, to: 20},
    ],
  },
};

const DEPTH = ['definitions', 'mechanism', 'secondExample', 'mistake', 'application', 'summary'];
const KINDS = ['key', 'fun', 'relevance', 'warning', 'practice'];
const LESSON_FIELDS = ['title', 'explanation', 'example', 'question', 'answer', 'distractor', 'correction', 'narration'];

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
    let list;
    if (Array.isArray(parsed)) list = parsed;
    else if (parsed && Array.isArray(parsed.lessons)) list = parsed.lessons;
    else if (parsed && typeof parsed === 'object' && parsed.id !== undefined) list = [parsed];
    else { problems.push(`${subject}/${file}: no lesson or lessons array`); continue; }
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

    const objectives = lesson.objectives ?? [];
    if (!Array.isArray(objectives) || objectives.length < 3 || objectives.length > 5) {
      problems.push(`${id}: ${Array.isArray(objectives) ? objectives.length : 0} objectives, needs 3 to 5`);
    } else {
      for (const goal of objectives) {
        const n = words(goal);
        if (n < 6 || n > 24) problems.push(`${id}: objective is ${n} words, needs 6 to 24: ${String(goal).slice(0, 60)}`);
      }
    }

    if (words(lesson.explanation) < 700) problems.push(`${id}: explanation ${words(lesson.explanation)} words, needs 700`);
    if (words(lesson.example) < 450) problems.push(`${id}: example ${words(lesson.example)} words, needs 450`);
    if (words(lesson.correction) < 40) problems.push(`${id}: correction ${words(lesson.correction)} words, needs 40`);
    if (words(lesson.narration) < 170) problems.push(`${id}: narration ${words(lesson.narration)} words, needs 170`);
    if (words(lesson.narration) > 340) problems.push(`${id}: narration ${words(lesson.narration)} words, keep it under 340`);

    const floors = {definitions: 120, mechanism: 200, secondExample: 150, mistake: 90, application: 110};
    for (const key of DEPTH) {
      const value = lesson.depth?.[key];
      if (!String(value ?? '').trim()) { problems.push(`${id}: missing depth.${key}`); continue; }
      if (key === 'summary') {
        if (words(value) < 25) problems.push(`${id}: depth.summary says too little (${words(value)} words)`);
        if (words(value) > 55) problems.push(`${id}: depth.summary runs past a summary (${words(value)} words)`);
      } else if (words(value) < floors[key]) {
        problems.push(`${id}: depth.${key} only ${words(value)} words, needs ${floors[key]}`);
      }
    }
    const total = words(lesson.explanation) + words(lesson.example) +
      DEPTH.reduce((sum, key) => sum + words(lesson.depth?.[key]), 0);
    if (total < 1900) problems.push(`${id}: ${total} instructional words, needs 1900`);

    const selfCheck = lesson.selfCheck ?? [];
    if (!Array.isArray(selfCheck) || selfCheck.length !== 3) {
      problems.push(`${id}: ${Array.isArray(selfCheck) ? selfCheck.length : 0} self-check items, needs exactly 3`);
    } else {
      for (const item of selfCheck) {
        if (!String(item?.question ?? '').trim() || !String(item?.answer ?? '').trim()) problems.push(`${id}: self-check item missing question or answer`);
        if (words(item?.explanation) < 45) problems.push(`${id}: self-check explanation only ${words(item?.explanation)} words, needs 45`);
      }
    }

    const readings = lesson.readings ?? [];
    if (!Array.isArray(readings) || readings.length < 2) problems.push(`${id}: cites fewer than two readings`);
    for (const reading of Array.isArray(readings) ? readings : []) {
      if (!/^https:\/\/\S+$/.test(String(reading?.url ?? ''))) problems.push(`${id}: reading is not https`);
      if (String(reading?.title ?? '').trim().length < 8) problems.push(`${id}: reading title says too little`);
      const note = String(reading?.note ?? '').trim();
      if (note.length < 60) problems.push(`${id}: reading note is ${note.length} characters, needs 60`);
      if (note.length > 220) problems.push(`${id}: reading note is ${note.length} characters, keep it under 220`);
    }
    if (Array.isArray(readings) && readings.length > 3) problems.push(`${id}: more than three readings`);

    const steps = lesson.visual?.steps ?? [];
    if (!Array.isArray(steps) || steps.length < 6) problems.push(`${id}: study sequence has ${steps?.length ?? 0} steps, needs 6`);
    if (Array.isArray(steps) && steps.length > 10) problems.push(`${id}: study sequence has ${steps.length} steps, keep it to 10`);
    if (!String(lesson.visual?.title ?? '').trim()) problems.push(`${id}: study sequence is untitled`);
    if (!String(lesson.visual?.description ?? '').trim()) problems.push(`${id}: study sequence is undescribed`);
    for (const step of Array.isArray(steps) ? steps : []) {
      if (words(step) < 5) problems.push(`${id}: study step says too little: ${String(step).slice(0, 40)}`);
    }

    const tips = lesson.tips ?? [];
    if (!Array.isArray(tips) || tips.length !== 6) problems.push(`${id}: ${tips?.length ?? 0} professor notes, needs 6`);
    if (Array.isArray(tips)) {
      for (const kind of KINDS) {
        if (!tips.some((tip) => tip?.kind === kind)) problems.push(`${id}: professor notes have no ${kind} note`);
      }
    }
    for (const tip of Array.isArray(tips) ? tips : []) {
      if (!KINDS.includes(tip?.kind)) problems.push(`${id}: note kind ${tip?.kind}`);
      const length = String(tip?.text ?? '').trim().length;
      if (length < 350 || length > 750) problems.push(`${id}: note is ${length} characters, needs 350 to 750`);
    }

    const texts = [
      lesson.title, lesson.explanation, lesson.example, lesson.question, lesson.answer,
      lesson.distractor, lesson.correction, lesson.narration,
      ...(Array.isArray(objectives) ? objectives : []),
      ...Object.values(lesson.depth ?? {}),
      ...(Array.isArray(selfCheck) ? selfCheck.flatMap((item) => [item?.question, item?.answer, item?.explanation]) : []),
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
   objectives: ${JSON.stringify(lesson.objectives)},
   narration: ${JSON.stringify(lesson.narration)},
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
   selfCheck: ${JSON.stringify(lesson.selfCheck)},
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
    objectives: lesson.objectives.map(clean),
    narration: clean(lesson.narration),
    explanation: clean(lesson.explanation),
    example: clean(lesson.example),
    question: clean(lesson.question),
    answer: clean(lesson.answer),
    distractor: clean(lesson.distractor),
    correction: clean(lesson.correction),
    depth: Object.fromEntries(DEPTH.map((key) => [key, clean(lesson.depth[key])])),
    selfCheck: lesson.selfCheck.map((item) => ({question: clean(item.question), answer: clean(item.answer), explanation: clean(item.explanation)})),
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
 objectives: string[];
 narration: string;
 explanation: string;
 example: string;
 question: string;
 answer: string;
 distractor: string;
 correction: string;
 depth: LessonDepth;
 selfCheck: {question: string; answer: string; explanation: string}[];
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
