import type {LessonDepth} from './lesson-depth';
import type {ProfessorTip} from './lesson-extras';
import {statisticsLevel1, type StatisticsLesson} from './statistics/level1';
import {statisticsLevel2} from './statistics/level2';
import {statisticsLevel3} from './statistics/level3';
import {statisticsLevel4} from './statistics/level4';
import {statisticsLevel5} from './statistics/level5';
import {statisticsLevel6} from './statistics/level6';
import {statisticsLevel7} from './statistics/level7';
import {statisticsLevel8} from './statistics/level8';
import {statisticsLevel9} from './statistics/level9';

export type {StatisticsLesson};

/**
 * The Statistics course: seventy lessons in seven levels.
 *
 * Authored level by level so each can be revised alone. Written for reading evidence
 * about brains, behaviour and medicine, so every method is introduced with the
 * question it answers and the question it leaves open.
 */
export const statisticsLessons: StatisticsLesson[] = [
 ...statisticsLevel1,
 ...statisticsLevel2,
 ...statisticsLevel3,
 ...statisticsLevel4,
 ...statisticsLevel5,
 ...statisticsLevel6,
 ...statisticsLevel7,
 ...statisticsLevel8,
 ...statisticsLevel9,
];

export const statisticsLevels = [
 {title: "Describing data honestly", topics: statisticsLessons.slice(0, 10)},
 {title: "Uncertainty made honest", topics: statisticsLessons.slice(10, 20)},
 {title: "Design decides the claim", topics: statisticsLessons.slice(20, 30)},
 {title: "Reading the evidence that reaches you", topics: statisticsLessons.slice(30, 40)},
 {title: "Measurement and the laboratory", topics: statisticsLessons.slice(40, 50)},
 {title: "Thinking in evidence", topics: statisticsLessons.slice(50, 60)},
 {title: "Evidence under pressure", topics: statisticsLessons.slice(60, 70)},
 {title: "Models and machines", topics: statisticsLessons.slice(70, 80)},
 {title: "Causal claims and predictions", topics: statisticsLessons.slice(80, 90)},
];

/** Kept beside the type so a topic built here carries the same fields as a base lesson. */
export type StatisticsTopic = {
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
