'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * A thumbnail that opens its image full size over the page: a dark backdrop,
 * the image fitted to the screen with its caption, and a close button at the
 * top right. Esc, the button or a click outside the image closes it.
 *
 * It is a link to the image underneath, so a middle click or a page without
 * JavaScript still opens the image on its own.
 */
const ImageZoom = ({
  src,
  alt,
  caption,
  className = '',
  children,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  className?: string;
  children: ReactNode;
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // The page under the dialog shouldn't scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = before;
    };
  }, [open]);

  const show = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // let the browser open a tab or download
    e.preventDefault();
    setOpen(true);
    dialog.current?.showModal();
  };
  // Clear the state here as well as on the dialog's close event (which Esc
  // sends), so the page scrolls again even if that event comes late.
  const close = () => {
    dialog.current?.close();
    setOpen(false);
  };

  return (
    <>
      <a href={src} onClick={show} className={className}>
        {children}
      </a>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClose={() => setOpen(false)}
        // A click on the dark area (the dialog itself or the figure around the image) closes it.
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop !== undefined) close();
        }}
        className='fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm open:flex'
      >
        <button
          type='button'
          onClick={close}
          aria-label='Close'
          className='absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
        >
          <svg aria-hidden='true' viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'>
            <path d='M6 6l12 12M18 6L6 18' />
          </svg>
        </button>
        {open && (
          <figure data-backdrop className='m-auto flex max-h-full flex-col items-center gap-3 px-4 py-16'>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images ship as-is */}
            <img
              src={src}
              alt={alt}
              className='max-h-[calc(100dvh-9rem)] max-w-[min(92vw,1600px)] rounded-md object-contain shadow-2xl'
            />
            {caption && (
              <figcaption data-backdrop className='max-w-[70ch] text-center font-mono text-xs leading-snug text-white/75'>
                {caption}
              </figcaption>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
};

export default ImageZoom;
