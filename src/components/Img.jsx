import { useState } from 'react';
import { BLOCKED, MAX_IMAGE, img } from '../data/images';

// Safe image: refuses images 1,2,3,9 and anything above 171; falls back gracefully if a file is missing
export default function Img({ n, alt = '', className = '', eager = false, hideOnError = false }) {
  const [bad, setBad] = useState(false);
  if (BLOCKED.includes(n) || n > MAX_IMAGE) return null;
  if (bad) return hideOnError ? null : <div className={`img-fb ${className}`} role="img" aria-label={alt} />;
  return (
    <img src={img(n)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBad(true)} />
  );
}
