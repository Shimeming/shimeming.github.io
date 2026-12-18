import { describe, expect, test } from 'vitest';
import { addDays, dayNumber, parseGallery, parseTimeline } from '../md-blocks';

describe('dates', () => {
  test('day numbers count whole days across a DST change', () => {
    expect(dayNumber('2026-11-02') - dayNumber('2026-10-30')).toBe(3);
  });
  test('addDays crosses month ends', () => {
    expect(addDays('2026-10-30', 3)).toBe('2026-11-02');
  });
  test('rejects a date that is not ISO', () => {
    expect(() => dayNumber('Oct 16')).toThrow(/ISO/);
  });
});

describe('parseTimeline', () => {
  const source = `
activity: 2026-10-15 | Commits per day | 1 0 2 0 0 0 0 0 0 0 0 0 4
# Prototype
2026-10-16 | Kickoff | Repo and **setup**.
2026-10-20 | Restart | In place.
# Pivot
2026-10-24 | Grid engine | Whole frames. | pivot
`;
  const t = parseTimeline(source);

  test('reads events with their phase and pivot flag', () => {
    expect(t.events.map((e) => [e.date, e.title, e.phase, e.pivot])).toEqual([
      ['2026-10-16', 'Kickoff', 0, false],
      ['2026-10-20', 'Restart', 0, false],
      ['2026-10-24', 'Grid engine', 1, true],
    ]);
    expect(t.events[0].body).toBe('Repo and **setup**.');
  });

  test('spans the events and the activity together', () => {
    expect(t.start).toBe('2026-10-15');
    expect(t.end).toBe('2026-10-27');
  });

  test('phases run back to back up to the end', () => {
    expect(t.phases).toEqual([
      { name: 'Prototype', start: '2026-10-16', end: '2026-10-24' },
      { name: 'Pivot', start: '2026-10-24', end: '2026-10-27' },
    ]);
  });

  test('reads activity counts', () => {
    expect(t.activity?.label).toBe('Commits per day');
    expect(t.activity?.counts).toHaveLength(13);
  });

  test('works without phases or activity', () => {
    const plain = parseTimeline('2026-01-01 | One');
    expect(plain.phases).toEqual([]);
    expect(plain.events[0].phase).toBe(-1);
    expect(plain.start).toBe('2026-01-01');
    expect(plain.end).toBe('2026-01-01');
  });

  test('rejects an event without a title, and an empty block', () => {
    expect(() => parseTimeline('2026-01-01 |')).toThrow(/title/);
    expect(() => parseTimeline('# Only a phase')).toThrow(/no events/);
  });
});

describe('parseGallery', () => {
  test('tells videos from images and reads the wide flag', () => {
    expect(
      parseGallery(`
/a/shot.webp | A *shot*
/a/clip.mp4 | A clip | wide
`),
    ).toEqual([
      { src: '/a/shot.webp', caption: 'A *shot*', kind: 'image', wide: false },
      { src: '/a/clip.mp4', caption: 'A clip', kind: 'video', wide: true },
    ]);
  });
});
