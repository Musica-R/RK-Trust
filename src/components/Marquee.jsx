import { FaSpa } from 'react-icons/fa';

export default function Marquee({ items, className = '', speed = 38 }) {
  const row = [...items, ...items];
  return (
    <div className={`mq ${className}`} aria-hidden="true">
      <div className="mq-t" style={{ animationDuration: `${speed}s` }}>
        {row.map((x, i) => (<span key={i}>{x}<FaSpa /></span>))}
      </div>
    </div>
  );
}
