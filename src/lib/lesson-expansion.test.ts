import {describe, expect, it} from 'vitest';
import {lessonExpansion} from './lesson-expansion';
import {allTopics, programs} from './programs';

/**
 * A lesson expansion exists to turn a twenty-word stub into a lesson. These
 * assertions are the definition of "lesson", so the standard is enforced on every
 * later edit rather than only on the day the text was authored.
 *
 * The word floors were set by measuring the modern course packs, which run roughly
 * 700 to 2200 words across explanation, example and depth. A floor of 600 rules out
 * the stub without demanding padding to the top of that band.
 */
const words = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/* Raise this as coverage lands. A floor rather than an exact count, because an exact
   count has to be edited on every addition and is eventually deleted. Never lower it:
   the number here is a promise about how much of the catalogue reads as a lesson. */
const EXPANDED_LESSONS_FLOOR = 280;

const lessonFor = (key: string) => {
  const [subject, id] = key.split('/');
  const program = programs.find(p => p.id === subject);
  if (!program) return undefined;
  return allTopics(program).find(topic => topic.id === id);
};

describe('lesson expansion', () => {
  const entries = Object.entries(lessonExpansion);

  it('covers at least the agreed number of lessons', () => {
    expect(entries.length).toBeGreaterThanOrEqual(EXPANDED_LESSONS_FLOOR);
  });

  it('never points at a lesson that does not exist', () => {
    const orphans = entries.map(([key]) => key).filter(key => !lessonFor(key));
    expect(orphans).toEqual([]);
  });

  it('gives every lesson a full explanation and a worked example', () => {
    const problems: string[] = [];
    for (const [key, expansion] of entries) {
      const explanation = words(expansion.explanation);
      const example = words(expansion.example);
      /* A twenty-word explanation is the stub this registry exists to replace, and a
         four-hundred-word one is an essay that a reader on a phone will not finish. */
      if (explanation < 140 || explanation > 300) problems.push(`${key} explanation ${explanation} words`);
      if (example < 110 || example > 280) problems.push(`${key} example ${example} words`);
    }
    expect(problems).toEqual([]);
  });

  it('clears the instructional word floor across explanation, example and depth', () => {
    const problems: string[] = [];
    for (const [key, expansion] of entries) {
      const total =
        words(expansion.explanation) +
        words(expansion.example) +
        Object.values(expansion.depth).reduce((total, field) => total + words(field), 0);
      if (total < 600) problems.push(`${key} total ${total} words`);
    }
    expect(problems).toEqual([]);
  });

  it('carries all six depth fields at usable length', () => {
    const fields = ['definitions', 'mechanism', 'secondExample', 'mistake', 'application', 'summary'];
    const problems: string[] = [];
    for (const [key, expansion] of entries) {
      for (const field of fields) {
        const value = expansion.depth[field as keyof typeof expansion.depth];
        if (typeof value !== 'string' || !value.trim()) problems.push(`${key} missing ${field}`);
        /* A summary is one sentence a reader should be able to carry away, so it is
           held to a tight band instead of the paragraph floor the other five meet. */
        else if (field === 'summary') {
          if (words(value) < 12) problems.push(`${key} summary says too little`);
          if (words(value) > 60) problems.push(`${key} summary runs past a summary`);
        } else if (words(value) < 30) problems.push(`${key} ${field} only ${words(value)} words`);
      }
      if (words(expansion.depth.summary) > 60) problems.push(`${key} summary runs past a summary`);
    }
    expect(problems).toEqual([]);
  });

  it('cites at least one reading and says what to read in it', () => {
    const problems: string[] = [];
    for (const [key, expansion] of entries) {
      if (!expansion.readings.length) problems.push(`${key} cites nothing`);
      for (const reading of expansion.readings) {
        if (!/^https:\/\/\S+$/.test(reading.url)) problems.push(`${key} has a non-https reading ${reading.url}`);
        if (reading.note.trim().length < 40) problems.push(`${key} reading note is a caption, not a direction`);
        if (!reading.title.trim()) problems.push(`${key} reading has no title`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('gives every lesson a text study sequence of at least three steps', () => {
    const problems: string[] = [];
    for (const [key, expansion] of entries) {
      const visual = expansion.visual;
      if (!visual) { problems.push(`${key} has no study sequence`); continue; }
      if (visual.steps.length < 3) problems.push(`${key} sequence has ${visual.steps.length} steps`);
      if (!visual.title.trim() || !visual.description.trim()) problems.push(`${key} sequence is untitled`);
      for (const step of visual.steps) if (words(step) < 2) problems.push(`${key} has an empty step`);
    }
    expect(problems).toEqual([]);
  });

  it('keeps long dashes and non-ASCII punctuation out of every field', () => {
    const problems: string[] = [];
    for (const [key, expansion] of entries) {
      const text = [
        expansion.explanation,
        expansion.example,
        ...Object.values(expansion.depth),
        ...expansion.readings.flatMap(r => [r.title, r.url, r.note]),
        expansion.visual.title,
        expansion.visual.description,
        ...expansion.visual.steps,
      ].join(' ');
      if (/[\u2013\u2014]/.test(text)) problems.push(`${key} contains an em or en dash`);
      if (/[^\x20-\x7E]/.test(text)) problems.push(`${key} contains a non-ASCII character`);
    }
    expect(problems).toEqual([]);
  });

  it('actually replaces the stub on the assembled lesson', () => {
    for (const key of Object.keys(lessonExpansion)) {
      const lesson = lessonFor(key);
      expect(lesson?.depth, key).toBeTruthy();
      expect(lesson?.readings?.length, key).toBeGreaterThanOrEqual(1);
      expect(words(lesson!.explanation), key).toBeGreaterThanOrEqual(140);
    }
  });
});
