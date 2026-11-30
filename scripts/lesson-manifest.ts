/**
 * List every published lesson, with its title, grouped by subject.
 *
 * Authoring notes for a thousand lessons needs a trustworthy index of what those
 * lessons are; guessing at ids produces notes keyed to nothing. This reads the
 * same programs the site renders, so the list cannot drift from the catalogue.
 *
 * Usage:
 *   npx tsx --tsconfig tsconfig.json scripts/lesson-manifest.ts
 *   npx tsx --tsconfig tsconfig.json scripts/lesson-manifest.ts finance
 *   npx tsx --tsconfig tsconfig.json scripts/lesson-manifest.ts --json
 */
import {programs, allTopics} from '../src/lib/programs';

const manifest: Record<string, {id: string; title: string}[]> = {};
for (const program of programs) {
  manifest[program.id] = allTopics(program).map((topic) => ({id: topic.id, title: topic.title}));
}

/* The full dump exists for authoring: a note has to be written against the lesson
   it will sit in, and an author who cannot read the explanation, the worked
   example and the correction writes generalities instead. */
const full: Record<string, unknown[]> = {};
for (const program of programs) {
  full[program.id] = allTopics(program).map((topic) => ({
    id: topic.id,
    title: topic.title,
    explanation: topic.explanation,
    example: topic.example,
    question: topic.question,
    answer: topic.answer,
    distractor: topic.distractor,
    correction: topic.correction,
    depth: topic.depth,
  }));
}

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const only = args.find((arg) => !arg.startsWith('--'));

if (only && !manifest[only]) {
  console.error(`Unknown subject ${only}. Known: ${Object.keys(manifest).join(', ')}`);
  process.exit(1);
}

const subjects = only ? [only] : Object.keys(manifest);

if (asJson) {
  console.log(JSON.stringify(Object.fromEntries(subjects.map((id) => [id, manifest[id]])), null, 2));
} else if (args.includes('--full')) {
  console.log(JSON.stringify(Object.fromEntries(subjects.map((id) => [id, full[id]])), null, 2));
} else {
  for (const id of subjects) {
    console.log(`\n${id}  (${manifest[id].length} lessons)`);
    for (const lesson of manifest[id]) console.log(`  ${lesson.id}  ${lesson.title}`);
  }
  console.log(`\n${subjects.reduce((sum, id) => sum + manifest[id].length, 0)} lessons`);
}
