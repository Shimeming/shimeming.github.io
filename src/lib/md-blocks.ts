/**
 * Parsers for the custom fenced blocks a project or article page can use in
 * its markdown. A block is an ordinary fenced code block whose language names
 * it; `src/components/markdown.tsx` swaps it for a rendered component.
 *
 * ```timeline
 * activity: 2026-10-16 | Commits per day | 1 1 0 2 1
 * # Prototype
 * 2026-10-16 | Kickoff | Body, inline **markdown** allowed.
 * 2026-11-16 | Grid engine | The world moves on whole frames. | pivot
 * ```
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

/** The ISO date `days` after `iso`. */
export function addDays(iso: string, days: number): string {
  return new Date((dayNumber(iso) + days) * DAY_MS).toISOString().slice(0, 10);
}

const splitCells = (line: string) => line.split('|').map((cell) => cell.trim());

export interface TimelinePhase {
  name: string;
  /** First event date in the phase. */
  start: string;
  /** The next phase's start, or the timeline's end for the last phase. */
  end: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  /** Inline markdown. */
  body: string;
  pivot: boolean;
  /** Index into `phases`, or -1 when the block has no phases. */
  phase: number;
}

export interface TimelineActivity {
  label: string;
  start: string;
  /** One count per day from `start`. */
  counts: number[];
}

export interface TimelineData {
  start: string;
  end: string;
  phases: TimelinePhase[];
  events: TimelineEvent[];
  activity?: TimelineActivity;
}

export function parseTimeline(source: string): TimelineData {
  const phaseNames: string[] = [];
  const events: TimelineEvent[] = [];
  let activity: TimelineActivity | undefined;

  for (const raw of source.split('\n')) {
    const line = raw.trim();
    if (!line) continue;

    if (line.startsWith('#')) {
      phaseNames.push(line.replace(/^#+\s*/, ''));
      continue;
    }

    if (/^activity:/i.test(line)) {
      const [start, label, counts] = splitCells(line.replace(/^activity:/i, ''));
      dayNumber(start);
      activity = {
        start,
        label: label || 'Activity',
        counts: (counts ?? '').split(/\s+/).filter(Boolean).map(Number),
      };
      if (activity.counts.some((n) => !Number.isFinite(n) || n < 0)) {
        throw new Error(`Timeline activity has a count that isn't a number: "${line}"`);
      }
      continue;
    }

    const [date, title, body = '', flags = ''] = splitCells(line);
    dayNumber(date);
    if (!title) throw new Error(`Timeline event has no title: "${line}"`);
    events.push({
      date,
      title,
      body,
      pivot: /\bpivot\b/i.test(flags),
      phase: phaseNames.length - 1,
    });
  }

  if (events.length === 0) throw new Error('Timeline has no events');

  const days = events.map((e) => dayNumber(e.date));
  let first = Math.min(...days);
  let last = Math.max(...days);
  if (activity && activity.counts.length > 0) {
    first = Math.min(first, dayNumber(activity.start));
    last = Math.max(last, dayNumber(activity.start) + activity.counts.length - 1);
  }
  const start = addDays('1970-01-01', first);
  const end = addDays('1970-01-01', last);

  const phases: TimelinePhase[] = phaseNames.map((name, i) => {
    const own = events.filter((e) => e.phase === i).map((e) => dayNumber(e.date));
    if (own.length === 0) throw new Error(`Timeline phase "${name}" has no events`);
    return { name, start: addDays('1970-01-01', Math.min(...own)), end };
  });
  // Phases run back to back: each ends where the next begins.
  for (let i = 0; i + 1 < phases.length; i++) phases[i].end = phases[i + 1].start;

  return { start, end, phases, events, activity };
}

export interface GalleryItem {
  src: string;
  /** Inline markdown. */
  caption: string;
  kind: 'image' | 'video';
  /** Span the gallery's full width. */
  wide: boolean;
}

const VIDEO_EXT = /\.(mp4|webm|mov)$/i;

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
