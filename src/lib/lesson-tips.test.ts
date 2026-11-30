import {describe,expect,it} from 'vitest';
import {programs,allTopics} from './programs';
import {lessonTips} from './lesson-tips';
import {isProfessorTipKind} from './lesson-extras';

const published=new Set(programs.flatMap(p=>allTopics(p).map(t=>`${p.id}/${t.id}`)));

describe('Professor Citachka notes', () => {
 it('only addresses lessons that are actually published', () => {
  /* A note keyed to a lesson id that does not exist renders nowhere and fails
     silently, which is exactly the kind of gap nobody notices for a year. */
  const orphans=Object.keys(lessonTips).filter(key=>!published.has(key));
  expect(orphans).toEqual([]);
 });

 it('gives every covered lesson a note set worth reading', () => {
  for(const [key,tips] of Object.entries(lessonTips)){
   expect(tips.length,`${key} has too few notes`).toBeGreaterThanOrEqual(4);
   expect(tips.length,`${key} has too many notes`).toBeLessThanOrEqual(5);
   for(const tip of tips){
    expect(isProfessorTipKind(tip.kind),`${key} has an unknown kind`).toBe(true);
    /* A note is a paragraph, not a caption. The floor is set high on purpose: a
       one-line aside reads as decoration and gets skipped, while the length here
       forces the note to carry a reason, a number or an example. */
    expect(tip.text.trim().length,`${key} has a note that says too little`).toBeGreaterThanOrEqual(280);
    expect(tip.text.trim().length,`${key} has a note that rambles`).toBeLessThanOrEqual(700);
   }
  }
 });

 it('does not repeat a note inside one lesson', () => {
  for(const [key,tips] of Object.entries(lessonTips)){
   const texts=tips.map(tip=>tip.text.trim().toLowerCase());
   expect(new Set(texts).size,`${key} repeats a note`).toBe(texts.length);
  }
 });

 it('covers at least the lessons authored so far, and may only grow', () => {
  /* A floor rather than an exact count: content lands subject by subject, and a
     test that had to be edited on every addition would be deleted rather than
     maintained. Raise this number as coverage grows; never lower it. */
  expect(Object.keys(lessonTips).length).toBeGreaterThanOrEqual(240);
 });
});
