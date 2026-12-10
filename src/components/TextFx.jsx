import { Fragment } from 'react';
import useReveal from '../hooks/useReveal';

// Headline: words rise one after another
export function SplitText({ text = '', as: Tag = 'h2', className = '', delay = 0, step = 70 }) {
  const [ref, seen] = useReveal({ threshold: 0.25 });
  const words = String(text).split(' ');
  return (
    <Tag ref={ref} className={`split ${seen ? 'in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ '--d': `${delay + i * step}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

// Paragraph: each sentence appears on its own line, one after another
export function Lines({ text = '', className = '', delay = 0, step = 160 }) {
  const [ref, seen] = useReveal({ threshold: 0.2 });
  const parts = String(text).match(/[^.!?।]+[.!?।]?/g) || [String(text)];
  return (
    <div ref={ref} className={`lines ${seen ? 'in' : ''} ${className}`}>
      {parts.map((s, i) => (
        <span className="ln" key={i} style={{ '--d': `${delay + i * step}ms` }}>{s.trim()}</span>
      ))}
    </div>
  );
}
