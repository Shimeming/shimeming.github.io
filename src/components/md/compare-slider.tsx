'use client';
import { useState } from 'react';

/**
 * Two same-size images of one scene, the after laid over the before and cut
 * at a divider you drag (or move with the arrow keys): before on the left,
 * after on the right. Fills its parent, which sets the shape.
 */
const CompareSlider = ({ before, after, label }: { before: string; after: string; label: string }) => {
  const [split, setSplit] = useState(50);
  const tag = 'pointer-events-none absolute top-2 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[10px] text-white/85';

  return (
    <div className='relative h-full w-full select-none overflow-hidden has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-inset has-[input:focus-visible]:ring-primary'>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images ship as-is */}
      <img src={before} alt={`${label}, before`} loading='lazy' decoding='async' className='absolute inset-0 h-full w-full object-contain' />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={after}
        alt={`${label}, after`}
        loading='lazy'
        decoding='async'
        className='absolute inset-0 h-full w-full object-contain'
        style={{ clipPath: `inset(0 0 0 ${split}%)` }}
      />
      <span aria-hidden='true' className='pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90 shadow-[0_0_6px_rgba(0,0,0,0.6)]' style={{ left: `${split}%` }}>
        <span className='absolute left-1/2 top-1/2 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-mono text-[11px] font-bold text-black shadow-md'>
          ⇆
        </span>
      </span>
      <span aria-hidden='true' className={`${tag} left-2`}>Before</span>
      <span aria-hidden='true' className={`${tag} right-2`}>After</span>
      <input
        type='range'
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label={`${label}: drag to compare before and after`}
        className='absolute inset-0 h-full w-full cursor-ew-resize opacity-0'
      />
    </div>
  );
};

export default CompareSlider;
