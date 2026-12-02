import type {LessonDepth} from './lesson-depth';

/**
 * A lesson expansion turns one of the original short-form lessons into the same
 * lesson shape the modern course packs use: a full explanation, a worked example,
 * the six-field depth set, a cited reading and a text study sequence.
 *
 * The original catalogue carried two kinds of lesson. Pack lessons arrive complete.
 * The base lessons, and the earliest continuation levels, carry a twenty-word
 * explanation and a one-line example, which reads as a quiz stub rather than a
 * lesson. Rather than rewrite the seven-field tuples those lessons are declared in,
 * an expansion is kept here, keyed by subject and stable published id, and laid over
 * the topic when the programme is assembled. The original tuple stays as the record
 * of what was first published, and the accessor overrides it at read time.
 *
 * Word floors are asserted in lesson-expansion.test.ts, not merely stated here: a
 * length written only in an authoring brief is a suggestion, and agents satisfy
 * suggestions by padding. The floors are in the test so the work cannot drift back
 * to short form on a later edit.
 */
export type LessonReading = {title: string; url: string; note: string};
export type LessonVisual = {title: string; description: string; steps: string[]};

export type LessonExpansion = {
  explanation: string;
  example: string;
  depth: LessonDepth;
  readings: LessonReading[];
  visual: LessonVisual;
};

/** One authored slice of lessons for a single subject. */
export type ExpansionSlice = {
  subject: string;
  expansions: Record<string, LessonExpansion>;
};

import * as financePart1 from './lesson-expansion/finance-part1';
import * as financePart2 from './lesson-expansion/finance-part2';
import * as businessFundingPart1 from './lesson-expansion/business-funding-part1';
import * as businessFundingPart2 from './lesson-expansion/business-funding-part2';
import * as businessFundingPart3 from './lesson-expansion/business-funding-part3';
import * as literaturePart1 from './lesson-expansion/literature-part1';
import * as musicPart1 from './lesson-expansion/music-part1';
import * as neurosciencePart1 from './lesson-expansion/neuroscience-part1';
import * as philosophyPart1 from './lesson-expansion/philosophy-part1';
import * as philosophyPart2 from './lesson-expansion/philosophy-part2';
import * as psychiatryPart1 from './lesson-expansion/psychiatry-part1';
import * as russianPart1 from './lesson-expansion/russian-part1';
import * as skincarePart1 from './lesson-expansion/skincare-part1';
import * as theologyPart1 from './lesson-expansion/theology-part1';
import * as veterinarySciencePart1 from './lesson-expansion/veterinary-science-part1';

const slices: ExpansionSlice[] = [
  financePart1,
  financePart2,
  businessFundingPart1,
  businessFundingPart2,
  businessFundingPart3,
  literaturePart1,
  musicPart1,
  neurosciencePart1,
  philosophyPart1,
  philosophyPart2,
  psychiatryPart1,
  russianPart1,
  skincarePart1,
  theologyPart1,
  veterinarySciencePart1,
];

/**
 * Expansions addressed by subject and lesson, built once at module load.
 * A duplicate key across slices is a mistake in the registry rather than a merge
 * decision, so it throws instead of silently letting the later file win.
 */
export const lessonExpansion: Record<string, LessonExpansion> = (() => {
  const merged: Record<string, LessonExpansion> = {};
  for (const slice of slices) {
    for (const [id, expansion] of Object.entries(slice.expansions)) {
      const key = `${slice.subject}/${id}`;
      if (merged[key]) throw new Error(`Duplicate lesson expansion: ${key}`);
      merged[key] = expansion;
    }
  }
  return merged;
})();

/** Overlay the expansion, when one exists, onto a lesson as it is assembled. */
export function expandTopic<T extends {id: string}>(subject: string, topic: T): T {
  const expansion = lessonExpansion[`${subject}/${topic.id}`];
  if (!expansion) return topic;
  return {
    ...topic,
    explanation: expansion.explanation,
    example: expansion.example,
    depth: expansion.depth,
    readings: expansion.readings,
    visual: expansion.visual,
  };
}
