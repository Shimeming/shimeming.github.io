'use client';
import { useState, type IframeHTMLAttributes } from 'react';

type Props = IframeHTMLAttributes<HTMLIFrameElement> & {
  /** Width and height only set the aspect ratio; the embed fills the width. */
  ratio: string;
  poster?: string;
  label?: string;
};

/**
 * An embedded game (an itch.io upload, say) that loads only when asked, like
 * itch.io's own "Run game" button: until then it's a poster, so the page
 * doesn't download a whole game for a reader who only scrolls past.
 */
const GameEmbed = ({ ratio, poster, label = 'Run game', title, ...iframe }: Props) => {
  const [running, setRunning] = useState(false);

  return (
    <span className='not-prose md-wide my-8 block'>
      <span
        className='relative block overflow-hidden rounded-lg border border-primary/20 bg-[#0b0f14]'
        style={{ aspectRatio: ratio }}
      >
        {running ? (
          <iframe {...iframe} title={title} className='absolute inset-0 h-full w-full' />
        ) : (
          <button
            type='button'
            onClick={() => setRunning(true)}
            aria-label={title ? `${label}: ${title.replace(/^Play\s+/i, '')}` : label}
            className='group absolute inset-0 grid cursor-pointer place-items-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary'
          >
            {poster && (
              <>
                {/* A blurred copy fills any bars left by a poster of another shape */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt='' aria-hidden='true' className='absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl' />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={poster} alt='' className='absolute inset-0 h-full w-full object-contain' />
              </>
            )}
            <span className='absolute inset-0 bg-black/35 transition-colors duration-200 group-hover:bg-black/20' />
            <span className='relative inline-flex items-center gap-2.5 rounded-md bg-primary px-6 py-3 font-mono text-sm font-bold uppercase tracking-wider text-background shadow-lg transition-transform duration-200 group-hover:scale-105 group-active:scale-95'>
              <svg viewBox='0 0 12 14' className='h-3.5 w-3' aria-hidden='true'>
                <path d='M0 0L12 7L0 14Z' fill='currentColor' />
              </svg>
              {label}
            </span>
          </button>
        )}
      </span>
    </span>
  );
};

export default GameEmbed;
