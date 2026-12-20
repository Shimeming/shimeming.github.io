import Reveal from '@/components/ui/reveal';
import { parseTimeline, shortDate, type TimelineEvent, type TimelineMedia } from '@/lib/md-blocks';
import CompareSlider from './compare-slider';
import ImageZoom from './image-zoom';
import InlineMarkdown, { plainText } from './inline-markdown';
import MediaStrip from './media-strip';

/** One picture, clip or before/after pair in a 16:10 frame, with its caption. */
const MediaSlide = ({ item, fallback }: { item: TimelineMedia; fallback: string }) => {
  const alt = plainText(item.caption) || fallback;
  return (
    <figure>
      <div className='aspect-[16/10] bg-[#0b0f14]'>
        {item.kind === 'compare' && item.after ? (
          <CompareSlider before={item.src} after={item.after} label={alt} />
        ) : item.kind === 'video' ? (
          <video src={item.src} aria-label={alt} autoPlay muted loop playsInline preload='metadata' className='h-full w-full object-contain' />
        ) : (
          <ImageZoom src={item.src} alt={alt} caption={item.caption && <InlineMarkdown>{item.caption}</InlineMarkdown>} className='block h-full outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary'>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images ship as-is */}
            <img src={item.src} alt={alt} loading='lazy' decoding='async' className='h-full w-full object-contain' />
          </ImageZoom>
        )}
      </div>
      {item.caption && (
        <figcaption className='px-4 py-2 font-mono text-[11px] leading-snug text-muted'>
          <InlineMarkdown>{item.caption}</InlineMarkdown>
        </figcaption>
      )}
    </figure>
  );
};

/** One event's card: the date (phones only; wider screens show it left of the
 *  spine), title and body, with the event's media beside them on wide screens
 *  and above them on phones. Several pieces of media make a strip to scroll. */
const EventCard = ({ event }: { event: TimelineEvent }) => (
  <article className='overflow-hidden rounded-xl border border-primary/20 bg-surface md:flex'>
    {event.media.length > 0 && (
      <div className='border-b border-primary/15 bg-surfaceFlat md:w-[40%] md:shrink-0 md:border-b-0 md:border-r'>
        <MediaStrip
          label={event.title}
          slides={event.media.map((item, i) => (
            <MediaSlide key={i} item={item} fallback={event.title} />
          ))}
        />
      </div>
    )}
    <div className='p-4 sm:p-5 md:self-center md:px-6'>
      <p className='flex flex-wrap items-baseline gap-x-3 font-mono text-[11px] text-muted'>
        <time dateTime={event.date} className='text-primary md:hidden'>
          {shortDate(event.date)}
        </time>
        {event.pivot && <span>Turning point</span>}
      </p>
      <h4 className='font-display text-lg font-semibold leading-snug text-foreground'>{event.title}</h4>
      {event.body && (
        <p className='mt-1.5 max-w-[62ch] text-[15px] leading-relaxed text-body'>
          <InlineMarkdown>{event.body}</InlineMarkdown>
        </p>
      )}
    </div>
  </article>
);

/**
 * A ```timeline fenced block (syntax in `src/lib/md-blocks.ts`): a vertical
 * timeline with its spine down the left. On wide screens each date sits left
 * of the spine and its card fills the rest of the width, media beside text;
 * on phones the date moves into the card. Each era opens with a label on the
 * spine.
 */
const TimelineBlock = ({ source }: { source: string }) => {
  const eras = parseTimeline(source);

  return (
    <div className='not-prose my-12'>
      <div className='relative'>
        {/* Spine: x = 11px on phones; on wide screens, past the 5.5rem date column and half the 2.5rem gap */}
        <div aria-hidden='true' className='absolute inset-y-2 left-[11px] w-px bg-primary/25 md:left-[6.75rem]' />

        {eras.map((era, e) => (
          <section key={e} className='relative pb-12 last:pb-0'>
            {era.name && (
              <Reveal className='relative mb-6 pl-7 md:pl-0'>
                <h3 className='inline-flex flex-wrap items-baseline gap-x-2 rounded-full border border-primary/30 bg-background px-3.5 py-1'>
                  <span className='font-mono text-[11px] font-bold uppercase tracking-widest text-primary'>
                    {String(e + 1).padStart(2, '0')} · {era.name}
                  </span>
                  <span className='font-mono text-[11px] text-muted'>
                    {era.start === era.end ? shortDate(era.start) : `${shortDate(era.start)} – ${shortDate(era.end)}`}
                  </span>
                </h3>
              </Reveal>
            )}

            <ol className='space-y-6'>
              {era.events.map((event, i) => (
                <li key={i} className='relative pl-9 md:grid md:grid-cols-[5.5rem_1fr] md:gap-x-10 md:pl-0'>
                  <span
                    aria-hidden='true'
                    className={`absolute left-[11px] top-6 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-background md:left-[6.75rem] ${
                      event.pivot ? 'h-4 w-4 bg-primary' : 'h-3 w-3 border-2 border-primary bg-background'
                    }`}
                  />
                  <time
                    dateTime={event.date}
                    className='hidden pt-[14px] text-right font-mono text-sm font-bold text-primary md:block'
                  >
                    {shortDate(event.date)}
                  </time>
                  <Reveal>
                    <EventCard event={event} />
                  </Reveal>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
};

export default TimelineBlock;
