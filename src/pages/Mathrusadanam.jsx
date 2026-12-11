import { Link } from 'react-router-dom';
import { FaCheckCircle, FaHandHoldingHeart } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { mathru, ui } from '../data/content';
import { HERO_IMG, video } from '../data/images';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { SplitText, Lines } from '../components/TextFx';
import Img from '../components/Img';

export default function Mathrusadanam() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={mathru.hero} sub={mathru.heroSub} bg={7} />

      <section className="sec">
        <div className="container split2">
          <div className="copy">
            <Reveal className="eyebrow">{t(mathru.introTag)}</Reveal>
            <SplitText as="h2" text={t(mathru.introTitle)} />
            <Lines text={t(mathru.introText)} className="lead" />
          </div>
          <Reveal variant="right" className="card-adm">
            <h3>{t(mathru.admTitle)}</h3>
            <ul className="checks">{mathru.adm.map((a, i) => <li key={i}><FaCheckCircle />{t(a)}</li>)}</ul>
            <Link to="/contact" className="btn btn-green">{t(ui.nav.contact)}</Link>
          </Reveal>
        </div>
      </section>

      <section className="sec sand">
        <div className="container">
          <SectionHead tag={t(mathru.dayTag)} title={t(mathru.dayTitle)} />
          <div className="day-g">
            {mathru.day.map((d, i) => (
              <Reveal className="day" key={i} delay={i * 130}>
                <h3>{t(d.t)}</h3>
                <p>{t(d.x)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container split2 rev">
          <div className="copy">
            <Reveal className="eyebrow">{t(mathru.careTag)}</Reveal>
            <SplitText as="h2" text={t(mathru.careTitle)} />
            <ul className="checks">{mathru.care.map((c, i) => <Reveal as="li" key={i} delay={i * 90} variant="right"><FaCheckCircle />{t(c)}</Reveal>)}</ul>
          </div>
          <Reveal variant="left" className="arch-wrap"><div className="arch"><Img n={73} alt="" /></div></Reveal>
        </div>
      </section>

      <section className="sec dark">
        <div className="container split2">
          <Reveal variant="left" className="vid-frame"><video src={video(3)} controls playsInline preload="metadata" /></Reveal>
          <div className="copy">
            <Reveal className="eyebrow light">{t(mathru.cultTag)}</Reveal>
            <SplitText as="h2" text={t(mathru.cultTitle)} />
            <Lines text={t(mathru.cultText)} className="lead" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container grid-2">
          <Reveal className="note-card" variant="left">
            <Reveal className="eyebrow">{t(mathru.trainTag)}</Reveal>
            <h3>{t(mathru.trainTitle)}</h3>
            <p>{t(mathru.trainText)}</p>
          </Reveal>
          <Reveal className="note-card tint" variant="right">
            <Reveal className="eyebrow">{t(mathru.outTag)}</Reveal>
            <h3>{t(mathru.outTitle)}</h3>
            <p>{t(mathru.outText)}</p>
            <Link to="/donate" className="btn btn-teal"><FaHandHoldingHeart /> {t(ui.donate)}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
