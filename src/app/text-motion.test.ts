import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

/*
 * The site used to animate a glow on every heading and paragraph under the pointer.
 * That was removed: it made the whole page glow at the cursor, and animating
 * text-shadow on hover repaints the glyphs. This test now guards the removal, so the
 * effect cannot creep back in when a stylesheet is next edited.
 */
it('does not animate sitewide text on hover', () => {
  const css = readFileSync('src/app/learning.css', 'utf8');
  expect(css).not.toContain('@keyframes text-hover-glow');
  expect(css).not.toContain('@keyframes text-hover-lift');
  expect(css).not.toMatch(/animation:\s*text-hover-glow/);
});
