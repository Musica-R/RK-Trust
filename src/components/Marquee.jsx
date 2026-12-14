import { FaSpa } from 'react-icons/fa';
import { useLang } from '../context/LangContext';

export default function Marquee({ items = [], className = '', speed = 38 }) {
  const { t } = useLang();
  // items may be plain strings or { en, ml } objects; always render a string
  const list = items.map((x) => {
    const v = t(x);
    return typeof v === 'string' || typeof v === 'number' ? v : String(v?.en ?? '');
  });
  const row = [...list, ...list];
  return (
    <div className={`mq ${className}`} aria-hidden="true">
      <div className="mq-t" style={{ animationDuration: `${speed}s` }}>
        {row.map((x, i) => (<span key={i}>{x}<FaSpa /></span>))}
      </div>
    </div>
  );
}