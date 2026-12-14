import { useEffect, useRef } from 'react';

// A normal <video> that pauses itself when less than `threshold` of it is on screen.
// All usual <video> props (src, controls, loop, muted, ...) work as before.
export default function AutoPauseVideo({ threshold = 0.25, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < threshold && !el.paused) el.pause();
      },
      { threshold: [0, threshold] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return <video ref={ref} {...props} />;
}