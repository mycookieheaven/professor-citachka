import {describe, expect, it} from 'vitest';
import {
  citationBasis,
  citationFloors,
  isPeerReviewed,
  isStandard,
} from './citation-policy';
import {allTopics, programs} from './programs';

/**
 * The citation standard, enforced.
 *
 * These assertions are the reason a future edit cannot quietly replace a study with a
 * blog post, or ship a lesson with nothing to read. The floors are measured from the
 * catalogue as it stands and raised as remediation lands.
 */
const CANONICAL_SUBJECTS = programs.map((program) => program.id);
/* Measured across the catalogue on the day this was written: 1230 of 1270 lessons cite
   something and the catalogue holds 3416 readings. Raise both; never lower them. */
const TOTAL_READINGS_FLOOR = 3416;
const LESSONS_WITH_READINGS_FLOOR = 1230;

const emptyUriOrBadNote = programs.flatMap((program) =>
  allTopics(program).flatMap((topic) =>
    (topic.readings ?? [])
      .filter((reading) => !/^https:\/\/\S+$/.test(reading.url) || reading.note.trim().length < 40)
      .map((reading) => `${program.id}/${topic.id}: ${reading.url}`),
  ),
);

describe('citation policy', () => {
  it('names a basis for every subject in the catalogue', () => {
    const missing = CANONICAL_SUBJECTS.filter((id) => !citationBasis[id]);
    expect(missing).toEqual([]);
  });

  it('keeps every cited reading on https with a note that says what to read', () => {
    expect(emptyUriOrBadNote).toEqual([]);
  });

  it('holds the empirical courses to peer-reviewed sources at the measured floor', () => {
    const problems: string[] = [];
    for (const [subject, floor] of Object.entries(citationFloors)) {
      const program = programs.find((entry) => entry.id === subject);
      if (!program) { problems.push(`${subject}: no such program`); continue; }
      const basis = citationBasis[subject];
      const counts = allTopics(program).filter((topic) =>
        (topic.readings ?? []).some((reading) =>
          basis === 'standards' ? isStandard(reading.url) : isPeerReviewed(reading.url),
        ),
      ).length;
      if (counts < floor.lessonsWithBasis) {
        problems.push(`${subject}: ${counts} lessons with a ${basis} citation, floor is ${floor.lessonsWithBasis}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it('keeps the total number of cited readings from falling', () => {
    const cited = programs.reduce(
      (total, program) => total + allTopics(program).filter((topic) => (topic.readings ?? []).length > 0).length,
      0,
    );
    expect(cited).toBeGreaterThanOrEqual(LESSONS_WITH_READINGS_FLOOR);
  });

  it('keeps the total number of readings from falling', () => {
    const total = programs.reduce(
      (sum, program) => sum + allTopics(program).reduce((inner, topic) => inner + (topic.readings ?? []).length, 0),
      0,
    );
    expect(total).toBeGreaterThanOrEqual(TOTAL_READINGS_FLOOR);
  });
});
