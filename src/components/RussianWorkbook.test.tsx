import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {RussianWorkbook, buildWorkbookSteps, wordsOf} from './RussianWorkbook';
import {russianWorkbook, type RussianWorkbookLesson} from '@/lib/russian-workbook';

afterEach(() => cleanup());

const sample: RussianWorkbookLesson = {
  note: 'Test note.',
  items: [
    {ru: 'мама', latin: 'MA-ma', en: 'mom'},
    {ru: 'мама дома', latin: 'MA-ma DO-ma', en: 'mom is at home'},
    {ru: 'папа', latin: 'PA-pa', en: 'dad'},
    {ru: 'папа дома', latin: 'PA-pa DO-ma', en: 'dad is at home'},
    {ru: 'баба', latin: 'BA-ba', en: 'grandma'},
    {ru: 'баба дома', latin: 'BA-ba DO-ma', en: 'grandma is at home'},
  ],
};

describe('Russian workbook steps', () => {
  it('builds the same cards every time, so server and browser agree', () => {
    expect(buildWorkbookSteps('01', sample)).toEqual(buildWorkbookSteps('01', sample));
  });

  it('teaches every item once, practices each one, and ends with the note and the recap', () => {
    const steps = buildWorkbookSteps('07', sample);
    for (const item of sample.items) {
      expect(steps.some((step) => step.kind === 'learn' && step.item === item)).toBe(true);
      expect(steps.some((step) => (step.kind === 'build' || step.kind === 'choose-ru') && step.item === item)).toBe(true);
    }
    expect(steps.at(-2)).toEqual({kind: 'note', note: sample.note});
    expect(steps.at(-1)).toMatchObject({kind: 'recap'});
  });

  it('gives multi-word sentences a word-tile build with two decoy words, single words a choice', () => {
    const steps = buildWorkbookSteps('07', sample);
    const build = steps.find((step) => step.kind === 'build' && step.item.ru === 'мама дома');
    expect(build && build.kind === 'build').toBe(true);
    if (build && build.kind === 'build') {
      for (const word of wordsOf('мама дома')) expect(build.tiles).toContain(word);
      expect(build.tiles.length).toBe(4);
    }
    const choose = steps.find((step) => step.kind === 'choose-ru' && step.item.ru === 'мама');
    expect(choose && choose.kind === 'choose-ru').toBe(true);
    if (choose && choose.kind === 'choose-ru') {
      expect(choose.options).toContain('мама');
      expect(choose.options).toHaveLength(2);
    }
  });

  it('asks what a sentence means only with two options, one of them right', () => {
    const steps = buildWorkbookSteps('07', sample);
    const asks = steps.filter((step) => step.kind === 'choose-en');
    expect(asks.length).toBeGreaterThan(0);
    for (const ask of asks) {
      if (ask.kind !== 'choose-en') continue;
      expect(ask.options).toHaveLength(2);
      expect(ask.options).toContain(ask.item.en);
    }
  });
});

describe('Russian workbook player', () => {
  it('walks a whole lesson: learn, answer, build, remember, recap', () => {
    const lesson = russianWorkbook['01'];
    expect(lesson).toBeTruthy();
    const steps = buildWorkbookSteps('01', lesson);
    const {container} = render(<RussianWorkbook topicId="01" lesson={lesson} />);
    expect(screen.getByRole('progressbar', {name: 'Lesson progress'})).toHaveAttribute('aria-valuenow', '1');
    for (let index = 0; index < steps.length; index += 1) {
      const step = steps[index];
      expect(screen.getByText(`Card ${index + 1} of ${steps.length}`)).toBeVisible();
      if (step.kind === 'learn' || step.kind === 'note') {
        fireEvent.click(screen.getByRole('button', {name: 'Next'}));
      } else if (step.kind === 'choose-ru') {
        fireEvent.click(screen.getByRole('button', {name: step.item.ru}));
        expect(screen.getByRole('status')).toHaveTextContent('Yes.');
        fireEvent.click(screen.getByRole('button', {name: 'Next'}));
      } else if (step.kind === 'choose-en') {
        fireEvent.click(screen.getByRole('button', {name: step.item.en}));
        expect(screen.getByRole('status')).toHaveTextContent('Yes.');
        fireEvent.click(screen.getByRole('button', {name: 'Next'}));
      } else if (step.kind === 'build') {
        for (const word of wordsOf(step.item.ru)) {
          const tile = [...container.querySelectorAll<HTMLButtonElement>('.rw-tile')].find(
            (button) => !button.disabled && button.textContent?.trim() === word,
          );
          expect(tile).toBeTruthy();
          fireEvent.click(tile!);
        }
        fireEvent.click(screen.getByRole('button', {name: 'Check'}));
        expect(screen.getByRole('status')).toHaveTextContent('Yes.');
        fireEvent.click(screen.getByRole('button', {name: 'Next'}));
      }
    }
    expect(screen.getByRole('heading', {name: /You practised \d+ sentences/})).toBeVisible();
  });

  it('tells a wrong choice kindly and lets the learner try again', () => {
    const {container} = render(
      <RussianWorkbook
        topicId="99"
        lesson={{note: 'Say it out loud.', items: [
          {ru: 'мама', latin: 'MA-ma', en: 'mom'},
          {ru: 'папа', latin: 'PA-pa', en: 'dad'},
        ]}}
      />,
    );
    fireEvent.click(screen.getByRole('button', {name: 'Next'}));
    expect(screen.getByRole('button', {name: 'мама'})).toBeVisible();
    const wrong = [...container.querySelectorAll<HTMLButtonElement>('.rw-option')].find((button) => button.textContent?.trim() === 'папа');
    fireEvent.click(wrong!);
    expect(screen.getByRole('status')).toHaveTextContent('Not that one.');
    expect(wrong?.disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', {name: 'мама'}));
    expect(screen.getByRole('status')).toHaveTextContent('Yes.');
  });
});
