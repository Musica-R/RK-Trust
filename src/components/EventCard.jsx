import { FaRegCalendarAlt } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { cats } from '../data/content';
import Reveal from './Reveal';
import Img from './Img';

export const fmtDate = (d, lang) =>
  new Date(`${d}T00:00:00`).toLocaleDateString(lang === 'ml' ? 'ml-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function EventCard({ e, i = 0 }) {
  const { t, lang } = useLang();
  return (
    <Reveal as="article" className="ev" delay={(i % 3) * 90}>
      <div className="ev-img">
        <Img n={e.img} alt={t(e.title)} />
        {/* <span className="ev-cat">{t(cats[e.cat])}</span> */}
      </div>
      <div className="ev-b">
        <time dateTime={e.d}><FaRegCalendarAlt /> {fmtDate(e.d, lang)}</time>
        <h3>{t(e.title)}</h3>
        <p>{t(e.text)}</p>
      </div>
    </Reveal>
  );
}
