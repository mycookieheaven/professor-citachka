import type {AdhdAutismLesson} from './adhd-autism/level1';
import {adhdAutismLevel1} from './adhd-autism/level1';
import {adhdAutismLevel2} from './adhd-autism/level2';
import {adhdAutismLevel3} from './adhd-autism/level3';
import {adhdAutismLevel4} from './adhd-autism/level4';
import {adhdAutismLevel5} from './adhd-autism/level5';
import {adhdAutismLevel6} from './adhd-autism/level6';
import {adhdAutismLevel7} from './adhd-autism/level7';
import {adhdAutismLevel8} from './adhd-autism/level8';

export type {AdhdAutismLesson};

/**
 * Psychiatry: ADHD and Autism. A dedicated course, sixty lessons in six levels.
 *
 * Separate from the general psychiatry department because these two conditions are
 * commonly missed, commonly confused with each other, and commonly described by people
 * who have never read the evidence. The course is written for the person living with
 * one or both, and for the family and clinician around them: recognition, the biology
 * with its limits named, assessment, supports that have evidence, medication evidence,
 * and the systems and ethics that decide what help is actually available.
 */
export const adhdAutismLessons: AdhdAutismLesson[] = [
 ...adhdAutismLevel1,
 ...adhdAutismLevel2,
 ...adhdAutismLevel3,
 ...adhdAutismLevel4,
 ...adhdAutismLevel5,
 ...adhdAutismLevel6,
 ...adhdAutismLevel7,
 ...adhdAutismLevel8,
];

export const adhdAutismLevels = [
 {title: "Foundations, language and recognition", topics: adhdAutismLessons.slice(0, 10)},
 {title: "Biology and cognition, with the caveats", topics: adhdAutismLessons.slice(10, 20)},
 {title: "Assessment from first appointment to report", topics: adhdAutismLessons.slice(20, 30)},
 {title: "Supports that work", topics: adhdAutismLessons.slice(30, 40)},
 {title: "Medication and treatment evidence", topics: adhdAutismLessons.slice(40, 50)},
 {title: "Systems, ethics and advocacy", topics: adhdAutismLessons.slice(50, 60)},
 {title: "Specific populations and presentations", topics: adhdAutismLessons.slice(60, 70)},
 {title: "Systems change and personal practice", topics: adhdAutismLessons.slice(70, 80)},
];
