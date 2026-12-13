import type {LessonDepth} from './lesson-depth';
import type {ProfessorTip} from './lesson-extras';
import {chemistryLevel1, type ChemistryLesson} from './chemistry/level1';
import {chemistryLevel2} from './chemistry/level2';
import {chemistryLevel3} from './chemistry/level3';
import {chemistryLevel4} from './chemistry/level4';
import {chemistryLevel5} from './chemistry/level5';
import {chemistryLevel6} from './chemistry/level6';
import {chemistryLevel7} from './chemistry/level7';
import {chemistryLevel8} from './chemistry/level8';
import {chemistryLevel9} from './chemistry/level9';

export type {ChemistryLesson};

/**
 * The Chemistry course, taught from counting particles to reading a safety sheet.
 *
 * Authored in two level files so each level can be revised on its own. Every lesson
 * carries the full depth set, so the audit counts it as a modern lesson rather than
 * as an outline.
 */
export const chemistryLessons: ChemistryLesson[] = [
 ...chemistryLevel1,
 ...chemistryLevel2,
 ...chemistryLevel3,
 ...chemistryLevel4,
 ...chemistryLevel5,
 ...chemistryLevel6,
 ...chemistryLevel7,
 ...chemistryLevel8,
 ...chemistryLevel9,
];

export const chemistryLevels = [
 {title: "Matter, measurement and reactions", topics: chemistryLessons.slice(0, 10)},
 {title: "Organic molecules and the chemistry of life", topics: chemistryLessons.slice(10, 20)},
 {title: "Energy, speed and balance", topics: chemistryLessons.slice(20, 30)},
 {title: "Measurement at the bench", topics: chemistryLessons.slice(30, 40)},
 {title: "The molecules life is built from", topics: chemistryLessons.slice(40, 50)},
 {title: "Chemistry in the clinic", topics: chemistryLessons.slice(50, 60)},
 {title: "The quantitative laboratory", topics: chemistryLessons.slice(60, 70)},
 {title: "The instruments explained", topics: chemistryLessons.slice(70, 80)},
 {title: "The arithmetic that changes a decision", topics: chemistryLessons.slice(80, 90)},
];

/** Kept beside the type so a topic built here carries the same fields as a base lesson. */
export type ChemistryTopic = {
 id: string;
 title: string;
 explanation: string;
 example: string;
 question: string;
 answer: string;
 distractor: string;
 correction: string;
 depth: LessonDepth;
 tips: ProfessorTip[];
};
