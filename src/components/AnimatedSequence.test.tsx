import {afterEach, describe, expect, it, vi} from 'vitest';
import {act, cleanup, fireEvent, render, screen} from '@testing-library/react';
import {AnimatedSequence} from './AnimatedSequence';

const visual = {
  title: 'An example trace',
  description: 'Six labelled steps that explain a process.',
  steps: ['First step of the trace.', 'Second step of the trace.', 'Third step of the trace.', 'Fourth step of the trace.', 'Fifth step of the trace.', 'Sixth step of the trace.'],
};

afterEach(() => { cleanup(); vi.useRealTimers(); delete (window as unknown as Record<string, unknown>).matchMedia; });

describe('AnimatedSequence', () => {
  it('renders as a figure with every step listed and controls available', () => {
    render(<AnimatedSequence visual={visual} />);
    const figure = screen.getByRole('figure', {name: 'An example trace'});
    expect(figure).toHaveTextContent('Sixth step of the trace.');
    expect(screen.getByRole('button', {name: /Step 1\./})).toHaveAttribute('aria-current', 'step');
    expect(screen.getByText('Step 1 of 6')).toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'Previous step'})).toBeDisabled();
    expect(screen.getByRole('button', {name: 'Play animation'})).toBeEnabled();
  });

  it('steps forward, backward and by clicking a step, updating the stage and the current marker', () => {
    render(<AnimatedSequence visual={visual} />);
    fireEvent.click(screen.getByRole('button', {name: 'Next step'}));
    expect(screen.getByText('Step 2 of 6')).toBeInTheDocument();
    expect(screen.getByRole('button', {name: /Step 2\./})).toHaveAttribute('aria-current', 'step');
    fireEvent.click(screen.getByRole('button', {name: /Step 5\./}));
    expect(screen.getByText('Step 5 of 6')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name: 'Next step'}));
    expect(screen.getByText('Step 6 of 6')).toBeInTheDocument();
    expect(screen.getByRole('button', {name: 'Next step'})).toBeDisabled();
    fireEvent.click(screen.getByRole('button', {name: 'Restart'}));
    expect(screen.getByText('Step 1 of 6')).toBeInTheDocument();
  });

  it('plays the steps in order and pauses when asked', () => {
    vi.useFakeTimers();
    render(<AnimatedSequence visual={visual} />);
    fireEvent.click(screen.getByRole('button', {name: 'Play animation'}));
    expect(screen.getByRole('button', {name: 'Pause animation'})).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(5200); });
    expect(screen.getByText('Step 2 of 6')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name: 'Pause animation'}));
    act(() => { vi.advanceTimersByTime(20000); });
    expect(screen.getByText('Step 2 of 6')).toBeInTheDocument();
  });

  it('holds still under reduced motion and says so', () => {
    Object.defineProperty(window, 'matchMedia', {value: vi.fn(() => ({matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn()})), configurable: true});
    render(<AnimatedSequence visual={visual} />);
    expect(screen.getByRole('button', {name: 'Play animation'})).toBeDisabled();
    expect(screen.getByText(/Reduced motion is on/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', {name: 'Next step'}));
    expect(screen.getByText('Step 2 of 6')).toBeInTheDocument();
  });
});
