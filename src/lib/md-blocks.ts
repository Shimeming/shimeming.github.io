/**
 * Parsers for the custom fenced blocks a project or article page can use in
 * its markdown. A block is an ordinary fenced code block whose language names
 * it; `src/components/markdown.tsx` swaps it for a rendered component.
 *
 * ```timeline
 * # Prototype
 * 2026-10-04 | Use Your Head | Body, inline **markdown** allowed.
 *   image: /projects/x/history/proto.webp | Optional caption
 *   image: /projects/x/history/opening.mp4 | A clip plays muted on a loop
 * 2026-11-16 | Grid engine | The world moves on whole frames. | pivot
 *   compare: /x/before.webp | /x/after.webp | One room, before and after
 * ```
 *
 * A `# Heading` starts an era. `image:` and `compare:` lines belong to the
 * event above them, in order; an event with more than one is shown as a strip
 * you can scroll through. A `compare:` pair must be the same size.
 *
 * Cells are split on `|`; write `\|` for a `|` inside a body or caption.
 *
 * ```gallery
 * /projects/x/shots/a.webp | Caption, inline markdown allowed
 * /projects/x/clips/b.mp4 | A looping clip | wide
 * ```
 */

const DAY_MS = 86_400_000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Whole days since the Unix epoch for an ISO date (UTC, so no DST drift). */
export function dayNumber(iso: string): number {
  if (!ISO_DATE.test(iso)) throw new Error(`Not an ISO date (YYYY-MM-DD): "${iso}"`);
  const [y, m, d] = iso.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Oct 16", with fixed month names so every renderer prints the same text. */
export function shortDate(iso: string): string {
  dayNumber(iso);
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

/** Split a line on its `|` separators; write `\\|` for a `|` inside a cell. */
const splitCells = (line: string) =>
  line.split(/(?<!\\)\|/).map((cell) => cell.replace(/\\\|/g, '|').trim());

const VIDEO_EXT = /\.(mp4|webm|mov)$/i;

export interface TimelineMedia {
  kind: 'image' | 'video' | 'compare';
  src: string;
  /** For `compare`: the after image, the same size as `src`. */
  after?: string;
  /** Inline markdown; also the alt text. */
  caption: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  /** Inline markdown. */
  body: string;
  pivot: boolean;
  media: TimelineMedia[];
}

export interface TimelineEra {
  /** Empty for events listed before any `# Heading`. */
  name: string;
  /** First and last event dates in the era. */
  start: string;
  end: string;
  events: TimelineEvent[];
}

export function parseTimeline(source: string): TimelineEra[] {
  const eras: { name: string; events: TimelineEvent[] }[] = [];

  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith('#')) {
      eras.push({ name: line.replace(/^#+\s*/, ''), events: [] });
      continue;
    }

    const media = line.match(/^(image|compare):(.*)$/i);
    if (media) {
      const last = eras.at(-1)?.events.at(-1);
      if (!last) throw new Error(`Timeline media comes before any event: "${line}"`);
      const cells = splitCells(media[2]);
      if (media[1].toLowerCase() === 'compare') {
        const [src, after, caption = ''] = cells;
        if (!src || !after) throw new Error(`Timeline compare needs a before and an after: "${line}"`);
        last.media.push({ kind: 'compare', src, after, caption });
      } else {
        const [src, caption = ''] = cells;
        if (!src) throw new Error(`Timeline image has no path: "${line}"`);
        last.media.push({ kind: VIDEO_EXT.test(src) ? 'video' : 'image', src, caption });
      }
      continue;
    }

    const [date, title, body = '', flags = ''] = splitCells(line);
    dayNumber(date);
    if (!title) throw new Error(`Timeline event has no title: "${line}"`);
    if (eras.length === 0) eras.push({ name: '', events: [] });
    eras[eras.length - 1].events.push({ date, title, body, pivot: /\bpivot\b/i.test(flags), media: [] });
  }

  if (eras.every((era) => era.events.length === 0)) throw new Error('Timeline has no events');

  return eras.map((era) => {
    if (era.events.length === 0) throw new Error(`Timeline era "${era.name}" has no events`);
    const days = era.events.map((e) => dayNumber(e.date));
    const first = era.events[days.indexOf(Math.min(...days))].date;
    const last = era.events[days.indexOf(Math.max(...days))].date;
    return { ...era, start: first, end: last };
  });
}

export interface GalleryItem {
  src: string;
  /** Inline markdown. */
  caption: string;
  kind: 'image' | 'video';
  /** Span the gallery's full width. */
  wide: boolean;
}

export function parseGallery(source: string): GalleryItem[] {
  return source
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [src, caption = '', flags = ''] = splitCells(line);
      return {
        src,
        caption,
        kind: VIDEO_EXT.test(src) ? 'video' : 'image',
        wide: /\bwide\b/i.test(flags),
      } satisfies GalleryItem;
    });
}
