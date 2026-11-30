import type {ProfessorTip} from '../lesson-extras';
import * as financePart1 from './finance-part1';
import * as financePart2 from './finance-part2';
import * as skincarePart1 from './skincare-part1';
import * as skincarePart2 from './skincare-part2';
import * as literaturePart1 from './literature-part1';
import * as literaturePart2 from './literature-part2';
import * as russianPart1 from './russian-part1';
import * as russianPart2 from './russian-part2';
import * as russianPart3 from './russian-part3';
import * as russianPart4 from './russian-part4';
import * as businessFundingPart1 from './business-funding-part1';
import * as businessFundingPart2 from './business-funding-part2';
import * as businessFundingPart3 from './business-funding-part3';
import * as neurosciencePart1 from './neuroscience-part1';
import * as neurosciencePart2 from './neuroscience-part2';
import * as veterinarySciencePart1 from './veterinary-science-part1';
import * as veterinarySciencePart2 from './veterinary-science-part2';
import * as neurosciencePart3 from './neuroscience-part3';
import * as theologyPart1 from './theology-part1';
import * as theologyPart2 from './theology-part2';
import * as theologyPart3 from './theology-part3';
import * as musicPart1 from './music-part1';
import * as musicPart2 from './music-part2';
import * as musicPart3 from './music-part3';
import * as psychiatryPart1 from './psychiatry-part1';
import * as psychiatryPart2 from './psychiatry-part2';
import * as psychiatryPart3 from './psychiatry-part3';
import * as philosophyPart1 from './philosophy-part1';
import * as philosophyPart2 from './philosophy-part2';
import * as philosophyPart3 from './philosophy-part3';

/**
 * Professor Citachka notes, addressed by subject and lesson.
 *
 * Notes live beside the lesson rather than inside it because most lessons are
 * authored as course packs, and a pack is validated JSON that is easier to leave
 * untouched than to reopen seventy six times. One map also makes coverage a
 * countable thing, so a test can state how much of the catalogue carries notes
 * instead of the claim being unverifiable.
 *
 * A subject is written in slices, one file per block of lesson ids, so two slices
 * of the same subject can be written at the same time without touching the same
 * file. Slice files are registered here; an unregistered slice renders nowhere.
 */
export type TipsModule = {subject: string; tips: Record<string, ProfessorTip[]>};

const modules: TipsModule[] = [
  financePart1,
  financePart2,
  skincarePart1,
  skincarePart2,
  literaturePart1,
  literaturePart2,
  russianPart1,
  russianPart2,
  russianPart3,
  russianPart4,
  businessFundingPart1,
  businessFundingPart2,
  businessFundingPart3,
  neurosciencePart1,
  neurosciencePart2,
  veterinarySciencePart1,
  veterinarySciencePart2,
  neurosciencePart3,
  theologyPart1,
  theologyPart2,
  theologyPart3,
  musicPart1,
  musicPart2,
  musicPart3,
  psychiatryPart1,
  psychiatryPart2,
  psychiatryPart3,
  philosophyPart1,
  philosophyPart2,
  philosophyPart3,
];

const bySubject: Record<string, Record<string, ProfessorTip[]>> = {};
for (const module of modules) {
  const subject = (module.subject ?? '').trim();
  if (!subject) throw new Error(`A professor notes file is missing its subject: ${JSON.stringify(Object.keys(module.tips ?? {}).slice(0, 3))}`);
  bySubject[subject] = {...(bySubject[subject] ?? {}), ...module.tips};
}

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
