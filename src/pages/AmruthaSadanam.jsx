import { Link } from 'react-router-dom';
import { FaBed, FaHammer, FaRupeeSign, FaHandHoldingHeart } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { amrutha, ui } from '../data/content';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { SplitText, Lines } from '../components/TextFx';
import Img from '../components/Img';

const ic = { room: FaBed, build: FaHammer, money: FaRupeeSign };

export default function AmruthaSadanam() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={amrutha.hero} sub={amrutha.heroSub} bg={40} />

      <section className="sec">
        <div className="container split2">
          <Reveal variant="left" className="arch-wrap light"><div className="arch"><Img n={40} alt={t(amrutha.hero)} /></div></Reveal>
          <div className="copy">
            <Reveal className="eyebrow">{t(amrutha.whyTag)}</Reveal>
            <SplitText as="h2" text={t(amrutha.whyTitle)} />
            <Lines text={t(amrutha.why)} className="lead" />
            <Reveal><p className="obj">{t(amrutha.objective)}</p></Reveal>
          </div>
        </div>
      </section>

      <section className="sec am slim">
        <div className="container">
          <div className="facts big">
            {amrutha.facts.map((f, i) => (
              <Reveal key={i} delay={i * 110} variant="zoom" className="fact"><b>{f.v}</b><span>{t(f.l)}</span></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <SectionHead tag={t(amrutha.progTag)} title={t(amrutha.progTitle)} />
          <div className="tl">
            {amrutha.prog.map((p, i) => (
              <Reveal key={i} className={`tl-i ${i % 2 ? 'r' : 'l'}`} variant={i % 2 ? 'right' : 'left'}>
                <span className="tl-y">{t(p.d)}</span>
                <p>{t(p.t)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="container">
          <SectionHead tag={t(amrutha.helpTag)} title={t(amrutha.helpTitle)} text={t(amrutha.note)} />
          <div className="svc-g three">
            {amrutha.help.map((h, i) => {
              const Ic = ic[h.k];
              return (
                <Reveal as="article" className="svc" key={h.k} delay={i * 110}>
                  <span className="svc-ic"><Ic /></span>
                  <h3>{t(h.t)}</h3>
                  <p>{t(h.x)}</p>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="c-row"><Link to="/donate" className="btn btn-teal"><FaHandHoldingHeart /> {t(ui.donate)}</Link></Reveal>
        </div>
      </section>
    </>
  );
}
