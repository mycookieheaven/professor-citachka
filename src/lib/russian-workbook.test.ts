import {describe, expect, it} from 'vitest';
import {russianWorkbook, russianWorkbookLessonIds} from './russian-workbook';
import {allTopics, programs} from './programs';

const russian = programs.find((program) => program.id === 'russian')!;
const topicIds = allTopics(russian).map((topic) => topic.id);

describe('Russian workbook coverage', () => {
  it('gives every one of the 150 published Russian lessons a workbook', () => {
    expect(topicIds).toHaveLength(150);
    expect(russianWorkbookLessonIds).toEqual(topicIds);
  });

  it('keeps every lesson short: 4 to 8 items and a one-line note of at most 110 characters', () => {
    for (const [id, lesson] of Object.entries(russianWorkbook)) {
      expect(lesson.items.length, `${id} item count`).toBeGreaterThanOrEqual(4);
      expect(lesson.items.length, `${id} item count`).toBeLessThanOrEqual(8);
      expect(lesson.note.length, `${id} note length`).toBeLessThanOrEqual(110);
      expect(lesson.note, `${id} note is ASCII English`).toMatch(/^[\x20-\x7E]+$/);
      expect(lesson.note, `${id} note has no long dash`).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it('writes each item as Cyrillic, stressed Latin and short English, with no repeats', () => {
    for (const [id, lesson] of Object.entries(russianWorkbook)) {
      const seenRu = new Set<string>();
      const seenEn = new Set<string>();
      for (const item of lesson.items) {
        expect(item.ru, `${id} ru has Cyrillic`).toMatch(/[\u0400-\u04FF]/);
        expect(item.latin, `${id} latin is ASCII`).toMatch(/^[\x20-\x7E]+$/);
        expect(item.en, `${id} en is ASCII`).toMatch(/^[\x20-\x7E]+$/);
        expect(item.latin, `${id} latin has no long dash`).not.toMatch(/[\u2013\u2014]/);
        expect(item.en, `${id} en has no long dash`).not.toMatch(/[\u2013\u2014]/);
        expect(seenRu.has(item.ru.toLowerCase()), `${id} duplicate ru ${item.ru}`).toBe(false);
        expect(seenEn.has(item.en.toLowerCase()), `${id} duplicate en ${item.en}`).toBe(false);
        seenRu.add(item.ru.toLowerCase());
        seenEn.add(item.en.toLowerCase());
      }
    }
  });

  it('teaches sentences, not just words: every lesson past the two alphabet lessons has at least three multi-word items', () => {
    for (const [id, lesson] of Object.entries(russianWorkbook)) {
      if (id === '01' || id === '02') continue;
      const multiWord = lesson.items.filter((item) => item.ru.trim().split(/\s+/).length >= 2).length;
      expect(multiWord, `${id} multi-word items`).toBeGreaterThanOrEqual(3);
    }
  });
});
