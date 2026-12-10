import { useMemo, useState } from 'react';
import { useLang } from '../context/LangContext';
import { cats, events, ui } from '../data/content';
import PageHero from '../components/PageHero';
import EventCard from '../components/EventCard';

const heroTitle = { en: 'Activities 2025-26', ml: 'പ്രവർത്തനങ്ങൾ 2025-26' };
const heroSub = { en: 'A year of prayer, festivals, health camps, visitors and a new building taking shape.', ml: 'പ്രാർത്ഥനയും ആഘോഷങ്ങളും ആരോഗ്യ ക്യാമ്പുകളും അതിഥികളും പുതിയ കെട്ടിടത്തിന്റെ തുടക്കവും നിറഞ്ഞ ഒരു വർഷം.' };

export default function Activities() {
  const { t } = useLang();
  const [cat, setCat] = useState('all');
  const list = useMemo(() => (cat === 'all' ? events : events.filter((e) => e.cat === cat)), [cat]);
  return (
    <>
      <PageHero title={heroTitle} sub={heroSub} bg={29} />
      <section className="sec">
        <div className="container">
          <div className="chips" role="tablist">
            <button type="button" className={cat === 'all' ? 'on' : ''} onClick={() => setCat('all')}>{t(ui.all)}</button>
            {Object.keys(cats).map((k) => (
              <button type="button" key={k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)}>{t(cats[k])}</button>
            ))}
          </div>
          <div className="ev-g" key={cat}>
            {list.map((e, i) => <EventCard e={e} i={i} key={e.d + e.img} />)}
          </div>
        </div>
      </section>
    </>
  );
}
