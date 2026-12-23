import { FaCheckCircle } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { about, brand } from '../data/content';
import { HERO_IMG } from '../data/images';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { SplitText, Lines } from '../components/TextFx';
import Img from '../components/Img';

const opening = {
  trust: { en: 'Radha-Krishna Public Charitable Trust', ml: 'രാധാകൃഷ്ണ പബ്ലിക് ചാരിറ്റബിൾ ട്രസ്റ്റ്' },
  by: { en: 'Inaugurated by', ml: 'ഉദ്ഘാടനം നിർവഹിച്ചത്' },
  name: { en: 'Sri. Sudarsan Bhagath', ml: 'ശ്രീ. സുദർശൻ ഭഗത്' },
  role: {
    en: 'Hon’ble Minister of State, Agriculture and Farmers Welfare, Government of India',
    ml: 'ബഹുമാനപ്പെട്ട കേന്ദ്ര കൃഷി-കർഷക ക്ഷേമ സഹമന്ത്രി, ഭാരത സർക്കാർ',
  },
  date: { en: 'Date: 21-01-2017', ml: 'തീയതി: 21-01-2017' },
  caption: { en: 'Annam Brahma', ml: 'അന്നം ബ്രഹ്മം' },
  photos: ["/images/13.jpeg", "/images/14.jpeg"],
  people: [
    { name: { en: 'Sri. Sudarsan Bhagath', ml: 'ശ്രീ. സുദർശൻ ഭഗത്' }, role: { en: 'Hon’ble Minister of State', ml: 'ബഹുമാനപ്പെട്ട കേന്ദ്ര സഹമന്ത്രി' } },
    { name: { en: 'Shafi Parambil', ml: 'ഷാഫി പറമ്പിൽ' }, role: { en: 'MLA', ml: 'എം.എൽ.എ.' } },
  ],
};

const sponsor = {
  title: { en: 'Sound System Sponsor', ml: 'സൗണ്ട് സിസ്റ്റം സ്പോൺസർ' },
  name: { en: 'Sri. Madhavan Kalpathy', ml: 'ശ്രീ. മാധവൻ കൽപ്പാത്തി' },
};

export default function About() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={about.hero} sub={about.heroSub} bg={HERO_IMG} />

      <section className="sec">
        <div className="container split2">
          <Reveal variant="left" className="arch-wrap"><div className="arch"><Img n={6} alt={t(brand.short)} /></div></Reveal>
          <div className="copy">
            <Reveal className="eyebrow">{t(about.storyTag)}</Reveal>
            <SplitText as="h2" text={t(about.storyTitle)} />
            <Lines text={t(about.storyText)} className="lead" />
          </div>
        </div>
      </section>

      <section className="sec dark center-txt">
        <div className="container narrow">
          <Reveal className="eyebrow light">{t(about.vmTag)}</Reveal>
          <SplitText as="h2" className="big" text={t(about.vmTitle)} />
          <Lines text={t(about.vmText)} className="lead" />
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <SectionHead tag={t(about.tlTag)} title={t(about.tlTitle)} />
          <div className="tl">
            {about.timeline.map((x, i) => (
              <Reveal key={x.y} className={`tl-i ${i % 2 ? 'r' : 'l'}`} variant={i % 2 ? 'right' : 'left'}>
                <span className="tl-y">{x.y}</span>
                <p>{t(x.t)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand center-txt">
        <div className="container">
          <Reveal className="inaug">
            <p className="eyebrow">{t(opening.trust)}</p>
            <p className="inaug-by">{t(opening.by)}</p>
            <h2>{t(opening.name)}</h2>
            <p>{t(opening.role)}</p>
            <p className="inaug-date">{t(opening.date)}</p>
          </Reveal>
          <h3 className="inaug-motto">{t(opening.caption)}</h3>
          <div className="inaug-g">
            {opening.photos.map((src, i) => (
              <Reveal as="figure" key={src} delay={i * 100}>
                <div className="inaug-ph"><img src={src} loading="lazy" alt={opening.people.map((p) => `${t(p.name)}, ${t(p.role)}`).join(' & ')} /></div>
                <figcaption>
                  {opening.people.map((p) => (
                    <p key={p.name.en}><b>{t(p.name)}</b><span>{t(p.role)}</span></p>
                  ))}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <SectionHead tag={t(about.recTag)} title={t(about.recTitle)} />
          <div className="rec-g">
            {about.recs.map((r, i) => (
              <Reveal className="rec" key={i} delay={(i % 3) * 100}><FaCheckCircle /><span>{t(r)}</span></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="container">
          <SectionHead tag={t(about.govTag)} title={t(about.govTitle)} text={t(about.govText)} />
          <div className="gov-g">
            {about.office.map((o, i) => (
              <Reveal className="gov" key={i} delay={(i % 4) * 90}><small>{t(o.r)}</small><b>{t(o.n)}</b><a href={`tel:+91${o.p}`}>{o.p}</a></Reveal>
            ))}
          </div>
          <div className="gov-2">
            <Reveal className="gov-box" variant="left">
              <h3>{t(about.patronsLabel)}</h3>
              <ul>{about.patrons.map((m) => <li key={m.p}>{t(m.n)}<br /><a href={`tel:+91${m.p}`}>{m.p}</a></li>)}</ul>
              <h3>{t(about.staffLabel)}</h3>
              <ul className="two">{about.staff.map((s, i) => <li key={i}><b>{t(s.n)}</b> <small>{t(s.r)}</small></li>)}</ul>
            </Reveal>
            <Reveal className="gov-box" variant="right">
              <h3>{t(about.execLabel)}</h3>
              <ul className="two">{about.exec.map((m) => <li key={m.p}>{t(m.n)}<br /><a href={`tel:+91${m.p}`}>{m.p}</a></li>)}</ul>
            </Reveal>
          </div>
          <Reveal className="gov-box" style={{ width: 'fit-content', maxWidth: '100%', margin: '20px auto 0 0', padding: '14px 22px', borderRadius: 16, textAlign: 'left' }}>
            <p style={{ fontSize: 12, color: 'var(--muted)' }}>{t(sponsor.title)}</p>
            <p style={{ fontSize: 14, fontWeight: 600 }}>{t(sponsor.name)}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}