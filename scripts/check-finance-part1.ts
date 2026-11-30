/* Standalone checker for the finance part 1 notes. It imports the authored
   object and compares it with the dump, so a missing key or a short note fails
   here rather than in a rendered page. */
import {readFileSync} from 'node:fs';
import {tips, subject} from '../src/lib/lesson-tips/finance-part1';

const dump = JSON.parse(
  readFileSync('/Users/melissaaguilera/.hermes/cache/scratch/authoring/finance.json', 'utf8'),
) as {finance: {id: string}[]};

const expected = dump.finance.slice(0, 40).map((lesson) => lesson.id);
const actual = Object.keys(tips);
const problems: string[] = [];

if (subject !== 'finance') problems.push(`subject is ${subject}`);
if (actual.length !== 40) problems.push(`expected 40 keys, found ${actual.length}`);
for (const id of expected) if (!actual.includes(id)) problems.push(`missing key ${id}`);
for (const id of actual) if (!expected.includes(id)) problems.push(`unexpected key ${id}`);

let notes = 0;
const kinds = new Set(['key', 'fun', 'relevance', 'warning']);
for (const id of actual) {
  const set = tips[id];
  if (set.length < 4 || set.length > 5) problems.push(`${id} has ${set.length} notes`);
  const seen = new Set<string>();
  for (const tip of set) {
    notes += 1;
    if (!kinds.has(tip.kind)) problems.push(`${id} bad kind ${tip.kind}`);
    const length = tip.text.trim().length;
    if (length < 300 || length > 650) problems.push(`${id} ${tip.kind} length ${length}`);
    if (/[\u2013\u2014]/.test(tip.text)) problems.push(`${id} contains a long dash`);
    if (/[^\x20-\x7E]/.test(tip.text)) problems.push(`${id} has non ascii text`);
    if (seen.has(tip.text)) problems.push(`${id} repeats a note`);
    seen.add(tip.text);
  }
}

console.log(`lessons ${actual.length}, notes ${notes}`);
console.log(problems.length === 0 ? 'ALL CHECKS PASSED' : problems.join('\n'));
if (problems.length > 0) process.exitCode = 1;
