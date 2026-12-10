import { FaSpa } from 'react-icons/fa';
import Reveal from './Reveal';
import { SplitText, Lines } from './TextFx';

export default function SectionHead({ tag, title, text, center = true, light = false }) {
  return (
    <div className={`sh ${center ? 'c' : ''} ${light ? 'light' : ''}`}>
      {tag && <Reveal className="eyebrow">{tag}</Reveal>}
      <SplitText as="h2" text={title} />
      <Reveal className="orn" variant="zoom"><i /><FaSpa /><i /></Reveal>
      {text && <Lines className="sh-p" text={text} />}
    </div>
  );
}
