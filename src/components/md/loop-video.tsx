'use client';

import { useEffect, useRef } from 'react';

/**
 * A short muted clip that loops like a GIF, but only plays while it's on
 * screen: nothing past its first frame downloads until it's scrolled into
 * view (or, in a strip, swiped into view), and it pauses again when it leaves.
 * A visitor who asked for reduced motion gets the first frame and controls
 * instead.
 */
const LoopVideo = ({ src, label, className = '' }: { src: string; label: string; className?: string }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} aria-label={label} muted loop playsInline preload='metadata' className={className} />;
};

export default LoopVideo;
