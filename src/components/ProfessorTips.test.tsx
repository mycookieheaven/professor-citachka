import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,render,screen} from '@testing-library/react';
import {ProfessorTips} from './ProfessorTips';
import {isProfessorTipKind,professorTipLabels} from '@/lib/lesson-extras';

afterEach(cleanup);

describe('Professor Citachka notes', () => {
 it('renders nothing when a lesson carries no notes', () => {
  const {container}=render(<ProfessorTips/>);
  expect(container).toBeEmptyDOMElement();
 });

 it('renders nothing for an empty list rather than an empty panel', () => {
  const {container}=render(<ProfessorTips tips={[]}/>);
  expect(container).toBeEmptyDOMElement();
 });

 it('labels each note by its kind so a surprise is not sold as a warning', () => {
  render(<ProfessorTips tips={[
   {kind:'key',text:'The stress mark decides the vowel sound.'},
   {kind:'fun',text:'The word for station is the same as the word for a large elegant building.'},
   {kind:'relevance',text:'This is what lets you read a menu without guessing.'},
   {kind:'warning',text:'Do not pronounce the final consonant as an English letter name.'},
  ]}/>);
  expect(screen.getByRole('heading',{name:/Professor Citachka notes/i})).toBeVisible();
  expect(screen.getByText(professorTipLabels.key)).toBeVisible();
  expect(screen.getByText(professorTipLabels.fun)).toBeVisible();
  expect(screen.getByText(professorTipLabels.relevance)).toBeVisible();
  expect(screen.getByText(professorTipLabels.warning)).toBeVisible();
  expect(screen.getByText('The stress mark decides the vowel sound.')).toBeVisible();
 });

 it('keeps one list item per note, in authored order', () => {
  render(<ProfessorTips tips={[{kind:'key',text:'First.'},{kind:'fun',text:'Second.'}]}/>);
  const items=screen.getAllByRole('listitem');
  expect(items).toHaveLength(2);
  expect(items[0]).toHaveTextContent('First.');
  expect(items[1]).toHaveTextContent('Second.');
 });

 it('adds no controls, so read-aloud treats notes as prose', () => {
  const {container}=render(<ProfessorTips tips={[{kind:'key',text:'A fact.'}]}/>);
  expect(container.querySelector('button,input,textarea,select,iframe,video')).toBeNull();
  expect(screen.queryByRole('button')).toBeNull();
 });

 it('rejects a kind that is not in the closed set', () => {
  expect(isProfessorTipKind('fun')).toBe(true);
  expect(isProfessorTipKind('announcement')).toBe(false);
  expect(isProfessorTipKind('')).toBe(false);
 });
});
