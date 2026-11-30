import {render,screen,cleanup} from '@testing-library/react';
import {afterEach,beforeEach,describe,it,expect,vi} from 'vitest';
import {LearningLesson} from './Learning';
import type {Program} from '@/lib/programs';

vi.mock('next/navigation',()=>({useRouter:()=>({push:vi.fn()}),usePathname:()=>'/learn/finance/31'}));

beforeEach(()=>localStorage.clear());
afterEach(cleanup);

/* A lesson that carries Professor notes, and whose id is the one the video map
   already points at, so one render proves both additions reach the page. */
const fixture:Program={
 id:'finance',title:'Fixture',description:'',
 levels:[{title:'Level one',topics:[{
  id:'31',title:'Compound growth',explanation:'Compounding applies a return to a balance that already contains earlier returns.',
  example:'A 6% annual rate doubles a balance in about twelve years.',question:'Is one year of growth at 6% compounded monthly exactly 6%?',
  answer:'No',distractor:'Yes',correction:'Monthly compounding produces a slightly higher effective rate.',
  tips:[
   {kind:'key',text:'Doubling time depends on the rate, not the starting amount.'},
   {kind:'fun',text:'The shortcut uses 72 because it divides evenly by so many numbers.'},
  ],
 }]}],
};

describe('a lesson shows Professor notes and a lesson video', () => {
 it('renders every authored note in the lesson flow', () => {
  render(<LearningLesson program={fixture} topicId='31'/>);
  expect(screen.getByRole('heading',{name:/Professor Citachka notes/i})).toBeVisible();
  expect(screen.getByText('Doubling time depends on the rate, not the starting amount.')).toBeVisible();
  expect(screen.getByText('The shortcut uses 72 because it divides evenly by so many numbers.')).toBeVisible();
  expect(screen.getByText('Key fact')).toBeVisible();
  expect(screen.getByText('Fun fact')).toBeVisible();
 });

 it('offers the mapped video without loading it until the reader asks', () => {
  render(<LearningLesson program={fixture} topicId='31'/>);
  expect(screen.getByRole('button',{name:'Load video here'})).toBeVisible();
  expect(document.querySelector('iframe')).toBeNull();
 });

 it('places the notes after the explanation and before the practice', () => {
  const {container}=render(<LearningLesson program={fixture} topicId='31'/>);
  const text=container.textContent??'';
  const heading=text.indexOf('Professor Citachka notes');
  expect(heading).toBeGreaterThan(text.indexOf('Understand the idea'));
  expect(heading).toBeLessThan(text.indexOf('Optional retrieval practice'));
 });
});
