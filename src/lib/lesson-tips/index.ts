import type {ProfessorTip} from '../lesson-extras';
import {financeTips} from './finance';

/**
 * Professor Citachka notes, addressed by subject and lesson.
 *
 * Notes live beside the lesson rather than inside it because most lessons are
 * authored as course packs, and a pack is validated JSON that is easier to leave
 * untouched than to reopen seventy six times. One map also means coverage is a
 * single countable thing, so a test can state how much of the catalogue carries
 * notes instead of the claim being unverifiable.
 *
 * A subject file is added here as it is written. Absence of a subject is not an
 * error: the lesson simply renders without the notes panel.
 */
const bySubject: Record<string, Record<string, ProfessorTip[]>> = {
  finance: financeTips,
};

/** Notes for one lesson, or undefined when none have been written yet. */
export function tipsFor(subject: string, lessonId: string): ProfessorTip[] | undefined {
  const tips = bySubject[subject]?.[lessonId];
  return tips && tips.length > 0 ? tips : undefined;
}

/** Every authored note, keyed `subject/lesson`, for coverage checks. */
export const lessonTips: Record<string, ProfessorTip[]> = Object.fromEntries(
  Object.entries(bySubject).flatMap(([subject, lessons]) =>
    Object.entries(lessons).map(([lessonId, tips]) => [`${subject}/${lessonId}`, tips]),
  ),
);
