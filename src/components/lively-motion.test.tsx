import {describe, expect, it} from 'vitest';
import {readFileSync} from 'node:fs';
import {cleanup, render, screen, fireEvent} from '@testing-library/react';
import {afterEach} from 'vitest';
import {CipherWheel, shiftText} from './CipherWheel';
import {ScrollReveal} from './ScrollReveal';

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute('data-motion');
});

describe('cipher wheel', () => {
  it('shifts letters and leaves everything else alone', () => {
    expect(shiftText('ATTACK AT DAWN', 3)).toBe('DWWDFN DW GDZQ');
    expect(shiftText('attack at dawn', 3)).toBe('dwwdfn dw gdzq');
    expect(shiftText('Mix3d, text!', 0)).toBe('Mix3d, text!');
    /* Punctuation, digits and spaces are not in the alphabet, so they pass through. */
    expect(shiftText('a b', 1)).toBe('b c');
    expect(shiftText('XYZ', 3)).toBe('ABC');
  });

  it('is the identity at 0 and wraps at 26', () => {
    for (const text of ['HELLO WORLD', 'the quick brown fox', 'Z']) {
      expect(shiftText(text, 0)).toBe(text);
      expect(shiftText(text, 26)).toBe(text);
      expect(shiftText(text, 52)).toBe(text);
    }
    expect(shiftText('ABC', 26 + 2)).toBe(shiftText('ABC', 2));
  });

  it('renders a readable readout and updates when the wheel turns', () => {
    render(<CipherWheel />);
    expect(screen.getByTestId('cipher-output').textContent).toBe('DWWDFN DW GDZQ');
    fireEvent.change(screen.getByLabelText(/Shift:/), {target: {value: '1'}});
    expect(screen.getByTestId('cipher-output').textContent).toBe('BUUBDL BU EBXO');
    fireEvent.change(screen.getByLabelText(/Your message/), {target: {value: 'abc'}});
    expect(screen.getByTestId('cipher-output').textContent).toBe('bcd');
  });

  it('announces the result rather than moving it silently', () => {
    render(<CipherWheel />);
    expect(screen.getByRole('status')).toBeTruthy();
    expect(screen.getByRole('status').getAttribute('aria-live')).toBe('polite');
  });
});

describe('scroll reveal', () => {
  it('leaves every section visible when the document is calm', () => {
    document.documentElement.setAttribute('data-motion', 'calm');
    const article = document.createElement('div');
    article.className = 'study-map';
    article.innerHTML = '<li><p>Unit one</p></li>';
    document.body.appendChild(article);
    render(<ScrollReveal />);
    /* The safety property: nothing is ever marked as waiting, so nothing is hidden. */
    expect(article.querySelector('[data-reveal]')).toBeNull();
    article.remove();
  });
});

describe('lively stylesheet', () => {
  const css = readFileSync('src/app/lively.css', 'utf8');

  it('animates only under the lively attribute, so calm stays still', () => {
    /* Parse rule by rule rather than line by line: a declaration sits inside its block,
       so a line-start check would pass a rule that is not scoped at all. Keyframe bodies
       match the same pattern and carry only transform and opacity, never animation. */
    const rules = Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g)).map((match) => ({
      selector: match[1].replace(/\/\*[\s\S]*?\*\//g, '').trim(),
      body: match[2],
    }));
    const unscoped = rules
      .filter((rule) => /(^|[^-\w])animation\s*:/.test(rule.body))
      .filter((rule) => !rule.selector.includes('html[data-motion="lively"]'))
      .map((rule) => rule.selector.slice(0, 70));
    expect(unscoped).toEqual([]);
    /* And there is real motion to scope, so the assertion above is not vacuous. */
    expect(rules.filter((rule) => /(^|[^-\w])animation\s*:/.test(rule.body)).length).toBeGreaterThanOrEqual(8);
  });

  it('keeps the compositor rules this project paid for', () => {
    /* No animated filter, and no transition or animation of layout properties. */
    expect(/animation:[^;]*\b(filter|height|width|top|left)\b/.test(css)).toBe(false);
    expect(/transition:[^;]*\b(filter|height|width|top|left)\b/.test(css)).toBe(false);
    expect(css).toContain('translate3d');
  });

  it('is imported by the root layout', () => {
    const layout = readFileSync('src/app/layout.tsx', 'utf8');
    expect(layout).toContain('./lively.css');
    expect(layout).toContain('<AmbientField />');
    expect(layout).toContain('<ScrollReveal />');
  });

  it('marks the decoration as hidden from assistive technology', () => {
    const field = readFileSync('src/components/AmbientField.tsx', 'utf8');
    expect(field).toContain('aria-hidden="true"');
  });
});
