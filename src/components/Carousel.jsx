import { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useLang } from '../context/LangContext';
import { ui } from '../data/content';

// Sliding carousel: autoplay, arrows, dots, swipe. 3 cards on desktop, 2 at 1024px, 1 at 768px.
export default function Carousel({ items, render, auto = 5600 }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [pv, setPv] = useState(3);
  const hold = useRef(false);
  const x0 = useRef(0);

  useEffect(() => {
    const f = () => setPv(window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);

  const max = Math.max(0, items.length - pv);
  useEffect(() => { if (i > max) setI(max); }, [max, i]);
  useEffect(() => {
    const id = setInterval(() => { if (!hold.current) setI((p) => (p >= max ? 0 : p + 1)); }, auto);
    return () => clearInterval(id);
  }, [max, auto]);

  const go = (d) => setI((p) => Math.min(max, Math.max(0, p + d)));

  return (
    <div
      className="car"
      onMouseEnter={() => { hold.current = true; }}
      onMouseLeave={() => { hold.current = false; }}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; hold.current = true; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - x0.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        hold.current = false;
      }}
    >
      <div className="car-vp">
        <div className="car-track" style={{ transform: `translateX(-${i * (100 / pv)}%)` }}>
          {items.map((it, k) => (
            <div className="car-slide" style={{ flex: `0 0 ${100 / pv}%` }} key={k}>{render(it, k)}</div>
          ))}
        </div>
      </div>
      <div className="car-ctl">
        <button type="button" aria-label={t(ui.prev)} onClick={() => go(-1)} disabled={i === 0}><FiChevronLeft /></button>
        <div className="car-dots">
          {Array.from({ length: max + 1 }, (_, k) => (
            <button type="button" key={k} aria-label={`${k + 1}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />
          ))}
        </div>
        <button type="button" aria-label={t(ui.next)} onClick={() => go(1)} disabled={i === max}><FiChevronRight /></button>
      </div>
    </div>
  );
}
