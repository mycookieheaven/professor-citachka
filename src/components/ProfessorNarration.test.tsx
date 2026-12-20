import {afterEach, describe, expect, it, vi} from 'vitest';
import {act, cleanup, fireEvent, render, screen} from '@testing-library/react';
import {ProfessorNarration} from './ProfessorNarration';
import type {Topic} from '@/lib/programs';

const topic: Topic = {
  id: '01',
  title: 'A test lesson',
  narration: 'Welcome, scholar. Today we take one idea apart until it is yours: cause, mechanism and the trap that waits for the hurried.',
  explanation: 'The first sentence explains the idea. The second sentence develops it further. The third sentence would be skipped by the fallback.',
  example: 'A worked example.',
  question: 'Why does it work?',
  answer: 'Because of the mechanism.',
  distractor: 'Because of a coincidence.',
  correction: 'A correction that says why the distractor fails.',
  depth: {
    definitions: 'Definitions.',
    mechanism: 'Mechanism.',
    secondExample: 'Second example.',
    mistake: 'Mistake.',
    application: 'Write one paragraph from memory and check it against the lesson.',
    summary: 'The one thing to retain is the mechanism, not the name.',
  },
  visual: {title: 'Trace', description: 'A trace.', steps: ['One step here.', 'Another step here.', 'A third step here.', 'A fourth step here.', 'A fifth step here.', 'A sixth step here.']},
  tips: [],
};

let spoken: FakeUtterance[] = [];

class FakeUtterance {
  text: string;
  lang = '';
  rate = 1;
  voice: unknown = null;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(text: string) { this.text = text; spoken.push(this); }
}

function installSpeech() {
  spoken = [];
  const speech = {speak: vi.fn(), cancel: vi.fn(), pause: vi.fn(), resume: vi.fn(), getVoices: vi.fn(() => [{lang: 'en-US', name: 'Samantha'}])};
  Object.defineProperty(window, 'speechSynthesis', {value: speech, configurable: true});
  Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', {value: FakeUtterance, configurable: true});
  return speech;
}

function removeSpeech() {
  delete (window as unknown as Record<string, unknown>).speechSynthesis;
  delete (globalThis as unknown as Record<string, unknown>).SpeechSynthesisUtterance;
}

afterEach(() => { cleanup(); removeSpeech(); });

describe('ProfessorNarration', () => {
  it('prints the authored narration as the welcome and lists every chapter', () => {
    render(<ProfessorNarration topic={topic} programTitle="Python" />);
    expect(screen.getByRole('heading', {name: 'Professor Citachka narrates this lesson'})).toBeInTheDocument();
    expect(screen.getByText(/Welcome, scholar\. Today we take one idea apart/)).toBeInTheDocument();
    expect(screen.getAllByText('What to retain').length).toBeGreaterThan(0);
    expect(screen.getAllByText('How to apply it').length).toBeGreaterThan(0);
    expect(screen.getByRole('button', {name: /Play narration/})).toBeInTheDocument();
  });

  it('composes a welcome from the lesson itself when no authored narration exists', () => {
    render(<ProfessorNarration topic={{...topic, narration: undefined}} programTitle="Linux" />);
    expect(screen.getByText(/Welcome to A test lesson, a lesson in the Linux department\. The first sentence explains the idea\./)).toBeInTheDocument();
  });

  it('speaks every chapter in order and advances the status as each one starts and ends', () => {
    const speech = installSpeech();
    render(<ProfessorNarration topic={topic} programTitle="Python" />);
    fireEvent.click(screen.getByRole('button', {name: /Play narration/}));
    expect(speech.cancel).toHaveBeenCalled();
    expect(speech.speak).toHaveBeenCalledTimes(3);
    expect(spoken[0].text).toContain('Welcome, scholar.');
    expect(spoken[0].voice).toEqual({lang: 'en-US', name: 'Samantha'});
    expect(spoken[1].text).toContain('The one thing to retain');
    act(() => { spoken[1].onstart?.(); });
    expect(screen.getByRole('status')).toHaveTextContent('Part 2 of 3: What to retain');
    act(() => { spoken[2].onend?.(); });
    expect(screen.getByRole('button', {name: /Play narration/})).toBeInTheDocument();
  });

  it('pauses, resumes and stops the narration', () => {
    const speech = installSpeech();
    render(<ProfessorNarration topic={topic} programTitle="Python" />);
    fireEvent.click(screen.getByRole('button', {name: /Play narration/}));
    fireEvent.click(screen.getByRole('button', {name: 'Pause narration'}));
    expect(speech.pause).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', {name: 'Resume narration'}));
    expect(speech.resume).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', {name: 'Stop narration'}));
    expect(speech.cancel).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('button', {name: /Play narration/})).toBeInTheDocument();
  });

  it('starts from a chosen chapter', () => {
    const speech = installSpeech();
    render(<ProfessorNarration topic={topic} programTitle="Python" />);
    fireEvent.click(screen.getByRole('button', {name: /What to retain/}));
    expect(speech.speak).toHaveBeenCalledTimes(2);
    expect(spoken[0].text).toContain('The one thing to retain');
  });

  it('explains honestly when the browser has no speech synthesis', () => {
    removeSpeech();
    render(<ProfessorNarration topic={topic} programTitle="Python" />);
    fireEvent.click(screen.getByRole('button', {name: /Play narration/}));
    expect(screen.getByRole('status')).toHaveTextContent('no speech synthesis');
  });
});
