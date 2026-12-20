import { parseGallery } from '@/lib/md-blocks';
import ImageZoom from './image-zoom';
import InlineMarkdown, { plainText } from './inline-markdown';

/** A ```gallery fenced block (syntax in `src/lib/md-blocks.ts`): a two-column
 *  grid (three columns on wide screens) of captioned screenshots and looping clips. An image opens full size
 *  over the page; a clip plays muted on a loop, like a GIF. */
const GalleryBlock = ({ source }: { source: string }) => {
  const items = parseGallery(source);
  return (
    <div className='not-prose my-10 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-3'>
      {items.map((item) => {
        const label = plainText(item.caption);
        const frame = 'block w-full rounded-md border border-primary/20 bg-surfaceFlat';
        return (
          <figure key={item.src} className={item.wide ? 'col-span-full' : undefined}>
            {item.kind === 'video' ? (
              <video
                src={item.src}
                className={frame}
                aria-label={label}
                autoPlay
                muted
                loop
                playsInline
                preload='metadata'
              />
            ) : (
              <ImageZoom
                src={item.src}
                alt={label}
                caption={item.caption && <InlineMarkdown>{item.caption}</InlineMarkdown>}
                className='group block overflow-hidden rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary'
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export, images ship as-is */}
                <img
                  src={item.src}
                  alt={label}
                  loading='lazy'
                  decoding='async'
                  className={`${frame} transition-[filter] duration-200 group-hover:brightness-110`}
                />
              </ImageZoom>
            )}
            {item.caption && (
              <figcaption className='mt-1.5 font-mono text-[11px] leading-snug text-muted'>
                <InlineMarkdown>{item.caption}</InlineMarkdown>
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
};

export default GalleryBlock;
