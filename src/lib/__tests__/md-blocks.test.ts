import { describe, expect, test } from 'vitest';
import { dayNumber, parseGallery, parseTimeline, shortDate } from '../md-blocks';

describe('dates', () => {
  test('day numbers count whole days across a DST change', () => {
    expect(dayNumber('2026-11-02') - dayNumber('2026-10-30')).toBe(3);
  });
  test('rejects a date that is not ISO', () => {
    expect(() => dayNumber('Oct 16')).toThrow(/ISO/);
  });
  test('short dates use fixed month names', () => {
    expect(shortDate('2026-10-04')).toBe('Oct 4');
  });
});

describe('parseTimeline', () => {
  const source = `
# Prototype
2026-10-04 | Use Your Head | A robot **head**.
  image: /h/proto.webp | The 2D greybox
  image: /h/opening.mp4
  compare: /h/before.webp | /h/after.webp | One room
2026-10-12 | Factory view
# Forest
2026-11-24 | Factory becomes forest | New story. | pivot
`;
  const eras = parseTimeline(source);

  test('groups events into eras with their date range', () => {
    expect(eras.map((e) => [e.name, e.start, e.end, e.events.length])).toEqual([
      ['Prototype', '2026-10-04', '2026-10-12', 2],
      ['Forest', '2026-11-24', '2026-11-24', 1],
    ]);
  });

  test('reads bodies, pivots and the media under an event, in order', () => {
    const [first, second] = eras[0].events;
    expect(first.body).toBe('A robot **head**.');
    expect(first.media).toEqual([
      { kind: 'image', src: '/h/proto.webp', caption: 'The 2D greybox' },
      { kind: 'video', src: '/h/opening.mp4', caption: '' },
      { kind: 'compare', src: '/h/before.webp', after: '/h/after.webp', caption: 'One room' },
    ]);
    expect(second.media).toEqual([]);
    expect(eras[1].events[0].pivot).toBe(true);
    expect(first.pivot).toBe(false);
  });

  test('events before any heading form one unnamed era', () => {
    const plain = parseTimeline('2026-01-01 | One');
    expect(plain).toHaveLength(1);
    expect(plain[0].name).toBe('');
  });

  test('rejects bad input', () => {
    expect(() => parseTimeline('2026-01-01 |')).toThrow(/title/);
    expect(() => parseTimeline('# Only an era')).toThrow(/no events/);
    expect(() => parseTimeline('image: /a.webp')).toThrow(/before any event/);
    expect(() => parseTimeline('2026-01-01 | One\ncompare: /a.webp')).toThrow(/before and an after/);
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

  test('an escaped pipe stays inside its cell', () => {
    expect(parseGallery('/a/shot.webp | Before \\| after')).toEqual([
      { src: '/a/shot.webp', caption: 'Before | after', kind: 'image', wide: false },
    ]);
  });
});
