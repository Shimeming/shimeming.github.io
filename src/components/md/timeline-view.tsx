'use client';
import { motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { revealContainer, revealItem, revealViewport } from '@/components/ui/reveal';
import { dayNumber, type TimelineData } from '@/lib/md-blocks';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Oct 16" — fixed names, so server and client render the same text. */
function shortDate(iso: string): string {
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

/** Keep a label anchored at `pct` inside the ruler near either edge. */
function edgeShift(pct: number): string {
  if (pct < 12) return 'translateX(-8px)';
  if (pct > 88) return 'translateX(calc(-100% + 8px))';
  return 'translateX(-50%)';
}

type Focus = { kind: 'event'; index: number } | { kind: 'day'; index: number } | null;

/**
 * A project timeline drawn as a drafting ruler: activity bars (one per day)
 * over an axis, the phases as bands under it, and a pin per event. Below the
 * ruler, the events are listed by phase. Hovering a pin or an entry lights
 * both, so the list and the ruler read as one figure.
 */
const TimelineView = ({ data, bodies }: { data: TimelineData; bodies: ReactNode[] }) => {
  const [focus, setFocus] = useState<Focus>(null);

  const first = dayNumber(data.start);
  const span = dayNumber(data.end) - first + 1;
  // Centre of a day's slot, as a percentage of the ruler's width.
  const at = (iso: string) => ((dayNumber(iso) - first + 0.5) / span) * 100;
  const edge = (iso: string) => ((dayNumber(iso) - first) / span) * 100;

  // One count per day across the whole span (days outside the activity are 0).
  const counts = Array.from({ length: span }, () => 0);
  if (data.activity) {
    const offset = dayNumber(data.activity.start) - first;
    data.activity.counts.forEach((n, i) => {
      if (offset + i >= 0 && offset + i < span) counts[offset + i] = n;
    });
  }
  const max = Math.max(1, ...counts);
  const peak = counts.indexOf(max);
  const total = counts.reduce((a, b) => a + b, 0);
  const dayIso = (i: number) => new Date((first + i) * 86_400_000).toISOString().slice(0, 10);

  // Month boundaries inside the span, for the scale under the bands.
  const months: { iso: string; label: string }[] = [];
  for (let i = 0; i < span; i++) {
    const iso = dayIso(i);
    if (i === 0 || iso.endsWith('-01')) {
      months.push({ iso, label: i === 0 ? shortDate(iso) : MONTHS[Number(iso.slice(5, 7)) - 1] });
    }
  }

  const activeEvent = focus?.kind === 'event' ? data.events[focus.index] : null;
  const activeDay = focus?.kind === 'day' ? focus.index : null;

  // Group events by phase for the list; a block without phases is one group.
  const groups =
    data.phases.length > 0
      ? data.phases.map((phase, p) => ({
        phase,
        number: p + 1,
        items: data.events.map((e, i) => ({ e, i })).filter(({ e }) => e.phase === p),
      }))
      : [{ phase: null, number: 0, items: data.events.map((e, i) => ({ e, i })) }];

  return (
    <div className='not-prose my-8'>
      {/* ── Ruler ─────────────────────────────────────────── */}
      <figure
        className='rounded-xl border border-primary/20 bg-surface px-4 pb-3 pt-4 sm:px-5'
        aria-label={`Timeline from ${shortDate(data.start)} to ${shortDate(data.end)}`}
      >
        {data.activity && (
          <figcaption className='mb-2 flex items-baseline justify-between gap-3 font-mono text-[11px] text-muted'>
            <span>{data.activity.label}</span>
            <span>
              {total} in {span} days
            </span>
          </figcaption>
        )}

        <div className='relative' onMouseLeave={() => setFocus(null)}>
          {/* Activity bars, anchored to the axis */}
          <div className='relative flex h-24 items-end gap-px sm:gap-[2px]' aria-hidden='true'>
            {counts.map((n, i) => (
              <div
                key={i}
                className='flex h-full flex-1 items-end'
                onMouseEnter={() => setFocus({ kind: 'day', index: i })}
              >
                <div
                  className={`w-full rounded-t-[2px] transition-colors duration-150 ${
                    activeDay === i ? 'bg-primary' : 'bg-primary/55'
                  }`}
                  style={{ height: n === 0 ? 0 : `${Math.max(6, (n / max) * 82)}%` }}
                />
              </div>
            ))}
            {/* Direct label on the peak only */}
            {data.activity && activeDay === null && !activeEvent && (
              <span
                className='pointer-events-none absolute top-0 whitespace-nowrap font-mono text-[10px] text-muted'
                style={{ left: `${((peak + 0.5) / span) * 100}%`, transform: edgeShift(((peak + 0.5) / span) * 100) }}
              >
                peak · {max} on {shortDate(dayIso(peak))}
              </span>
            )}
          </div>

          {/* Axis */}
          <div className='h-px bg-primary/50' />

          {/* Phase bands */}
          {data.phases.length > 0 && (
            <div className='relative mt-1.5 h-6'>
              {data.phases.map((phase, p) => (
                <div
                  key={phase.name}
                  title={phase.name}
                  className={`absolute inset-y-0 flex items-center overflow-hidden border-l border-primary/40 px-1 ${
                    p % 2 === 0 ? 'bg-primary/[0.07]' : 'bg-primary/[0.13]'
                  } ${activeEvent?.phase === p ? 'text-primary' : 'text-muted'}`}
                  style={{
                    left: `${edge(phase.start)}%`,
                    width: `${edge(phase.end) - edge(phase.start) + (p === data.phases.length - 1 ? 100 / span : 0)}%`,
                  }}
                >
                  <span className='truncate font-mono text-[10px] font-bold uppercase tracking-wide'>
                    {phase.name}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Month scale */}
          <div className='relative mt-1 h-4 font-mono text-[10px] text-muted' aria-hidden='true'>
            {months.map((m) => (
              <span key={m.iso} className='absolute top-0 whitespace-nowrap' style={{ left: `${edge(m.iso)}%` }}>
                {m.label}
              </span>
            ))}
            <span className='absolute right-0 top-0'>{shortDate(data.end)}</span>
          </div>

          {/* Event pins, centred on the axis */}
          <div className='pointer-events-none absolute inset-x-0 top-24 h-0'>
            {data.events.map((e, i) => {
              const active = activeEvent === e;
              return (
                <button
                  key={i}
                  type='button'
                  aria-label={`${shortDate(e.date)}: ${e.title}`}
                  onMouseEnter={() => setFocus({ kind: 'event', index: i })}
                  onFocus={() => setFocus({ kind: 'event', index: i })}
                  onBlur={() => setFocus(null)}
                  className='pointer-events-auto absolute top-0 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary'
                  style={{ left: `${at(e.date)}%` }}
                >
                  <span
                    className={`block transition-transform duration-150 ${
                      e.pivot ? 'h-2.5 w-2.5 rotate-45 border-2 border-accent' : 'h-2.5 w-2.5 rounded-full border-2 border-primary'
                    } ${active ? (e.pivot ? 'scale-150 bg-accent' : 'scale-150 bg-primary') : 'bg-surface'}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Guide and readout for whatever is in focus */}
          {(activeEvent || activeDay !== null) && (
            <div className='pointer-events-none absolute inset-x-0 top-0 h-24' aria-hidden='true'>
              {(() => {
                const pct = activeEvent ? at(activeEvent.date) : ((activeDay! + 0.5) / span) * 100;
                const text = activeEvent
                  ? `${shortDate(activeEvent.date)} · ${activeEvent.title}`
                  : `${shortDate(dayIso(activeDay!))} · ${counts[activeDay!]} ${
                    counts[activeDay!] === 1 ? 'commit' : 'commits'
                  }`;
                return (
                  <>
                    <div className='absolute inset-y-0 w-px bg-primary/60' style={{ left: `${pct}%` }} />
                    <span
                      className='absolute -top-1 whitespace-nowrap rounded border border-primary/30 bg-surface px-1.5 py-0.5 font-mono text-[10px] text-foreground shadow-sm'
                      style={{ left: `${pct}%`, transform: edgeShift(pct) }}
                    >
                      {text}
                    </span>
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </figure>

      {/* ── Event list ────────────────────────────────────── */}
      <div className='mt-6 space-y-6'>
        {groups.map((group) => (
          <section key={group.phase?.name ?? 'events'}>
            {group.phase && (
              <h4 className='mb-2 flex items-baseline gap-3 font-mono text-[11px] font-bold uppercase tracking-widest text-primary'>
                <span>
                  {String(group.number).padStart(2, '0')} · {group.phase.name}
                </span>
                <span className='font-normal normal-case tracking-normal text-muted'>
                  {shortDate(group.phase.start)} – {shortDate(group.items[group.items.length - 1].e.date)}
                </span>
              </h4>
            )}
            <motion.ol
              className='border-l border-primary/20'
              variants={revealContainer}
              initial='hidden'
              whileInView='visible'
              viewport={revealViewport}
            >
              {group.items.map(({ e, i }) => {
                const active = activeEvent === e;
                return (
                  <motion.li
                    key={i}
                    variants={revealItem}
                    onMouseEnter={() => setFocus({ kind: 'event', index: i })}
                    onMouseLeave={() => setFocus(null)}
                    className={`relative -ml-px grid grid-cols-[3.75rem_1fr] gap-x-3 border-l-2 py-2 pl-3 pr-2 transition-colors duration-150 sm:grid-cols-[4.5rem_1fr] ${
                      active ? 'border-primary bg-primary/[0.04]' : 'border-transparent'
                    }`}
                  >
                    <time dateTime={e.date} className='pt-0.5 font-mono text-[12px] text-muted'>
                      {shortDate(e.date)}
                    </time>
                    <div>
                      <p className='font-display text-[15px] font-semibold leading-snug text-foreground'>
                        {e.title}
                        {e.pivot && <span className='ml-2 font-caveat text-lg font-normal text-accent'>pivot</span>}
                      </p>
                      {e.body && <p className='mt-0.5 text-sm leading-relaxed text-body'>{bodies[i]}</p>}
                    </div>
                  </motion.li>
                );
              })}
            </motion.ol>
          </section>
        ))}
      </div>
    </div>
  );
};

export default TimelineView;
