import { useEffect, useState } from 'react';
import useReveal from '../hooks/useReveal';

export default function Counter({ to, duration = 1600 }) {
  const [ref, seen] = useReveal({ threshold: 0.4 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    let start = null;
    let raf;
    const step = (ts) => {
      start = start ?? ts;
      const p = Math.min((ts - start) / duration, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return <span ref={ref}>{v}</span>;
}
