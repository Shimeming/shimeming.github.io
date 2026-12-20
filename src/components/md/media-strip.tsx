'use client';
import { useRef, useState, type ReactNode } from 'react';

const arrow =
  'pointer-events-auto grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white shadow transition-[opacity,background-color] duration-200 hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-0';

/**
 * A row of slides you scroll through sideways: swipe or trackpad, the arrows,
 * or the dots. Each slide starts with a 16:10 media frame (the arrows and dots
 * sit over it) and may have a caption below. One slide is shown as is.
 */
const MediaStrip = ({ slides, label }: { slides: ReactNode[]; label: string }) => {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (slides.length < 2) return <>{slides[0]}</>;

  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className='relative' role='region' aria-roledescription='carousel' aria-label={label}>
      <div ref={track} onScroll={onScroll} className='no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain'>
        {slides.map((slide, i) => (
          <div
            key={i}
            role='group'
            aria-roledescription='slide'
            aria-label={`${i + 1} of ${slides.length}`}
            className='w-full shrink-0 snap-start'
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Over the media frame: arrows at the sides, dots along the bottom */}
      <div className='pointer-events-none absolute inset-x-0 top-0 flex aspect-[16/10] items-center justify-between px-2'>
        <button type='button' onClick={() => go(index - 1)} disabled={index === 0} aria-label='Previous' className={arrow}>
          <svg viewBox='0 0 10 10' className='h-2.5 w-2.5' aria-hidden='true'>
            <path d='M7 1L3 5l4 4' fill='none' stroke='currentColor' strokeWidth='1.8' />
          </svg>
        </button>
        <button type='button' onClick={() => go(index + 1)} disabled={index === slides.length - 1} aria-label='Next' className={arrow}>
          <svg viewBox='0 0 10 10' className='h-2.5 w-2.5' aria-hidden='true'>
            <path d='M3 1l4 4-4 4' fill='none' stroke='currentColor' strokeWidth='1.8' />
          </svg>
        </button>
        <div className='pointer-events-auto absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/45 px-2 py-1'>
          {slides.map((_, i) => (
            <button
              key={i}
              type='button'
              onClick={() => go(i)}
              aria-label={`Slide ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${i === index ? 'w-4 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/70'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaStrip;
