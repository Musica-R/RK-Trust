import { Link } from 'react-router-dom';
import { FaUtensils, FaUserMd, FaOm, FaSpa, FaUsers, FaHandHoldingHeart, FaCheckCircle, FaRegCalendarAlt, FaUtensilSpoon, FaBed, FaHammer, FaRupeeSign } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { useLang } from '../context/LangContext';
import { brand, ui, home, events, cats } from '../data/content';
import { supporters } from '../data/site';
import { HERO_IMG, video } from '../data/images';
import { SplitText, Lines } from '../components/TextFx';
import Reveal from '../components/Reveal';
import SectionHead from '../components/SectionHead';
import Counter from '../components/Counter';
import Carousel from '../components/Carousel';
import Marquee from '../components/Marquee';
import Img from '../components/Img';
import BankCard from '../components/BankCard';
import { fmtDate } from '../components/EventCard';
import AutoPauseVideo from '../components/AutoPauseVideo';

const svcIcons = { food: FaUtensils, care: FaUserMd, spirit: FaOm, wellness: FaSpa, community: FaUsers, outreach: FaHandHoldingHeart };
const wayIcons = { meal: FaUtensilSpoon, room: FaBed, build: FaHammer, money: FaRupeeSign };
const moments = events.filter((e) => e.star);

export default function Home() {
  const { t, lang } = useLang();
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <video className="hero-vid" src={video(4)} autoPlay muted loop playsInline preload="metadata" />
        <div className="hero-shade" />
        <div className="container hero-in">
          <div className="hero-txt">
            <Reveal className="eyebrow light">{t(home.eyebrow)}</Reveal>
            <SplitText as="h1" className="hero-h" text={t(home.title)} delay={250} step={110} />
            <Lines className="hero-p" text={t(home.sub)} delay={900} step={260} />
            <Reveal delay={1500} className="btn-row">
              <Link to="/donate" className="btn btn-green"><FaHandHoldingHeart /> {t(ui.donate)}</Link>
              <Link to="/mathrusadanam" className="btn btn-ghost">{t(ui.explore)} <FiArrowRight /></Link>
            </Reveal>
          </div>
        </div>
        <div className="hero-motto"><span>{t(brand.motto)}</span><i />{t(brand.mottoMean)}</div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="container">
          <div className="stats-g">
            {home.stats.map((s, i) => (
              <Reveal className="stat" key={i} delay={i * 110} variant="zoom">
                <strong><Counter to={s.n} /></strong>
                <span>{t(s.label)}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="sec">
        <div className="container split2">
          <Reveal variant="left" className="arch-wrap">
            <div className="arch"><Img n={HERO_IMG} alt={t(brand.short)} eager /></div>
            <div className="badge"><b>{t(home.badge)}</b><span>{t(brand.short)}</span></div>
          </Reveal>
          <div className="copy">
            <Reveal className="eyebrow">{t(home.aboutTag)}</Reveal>
            <SplitText as="h2" text={t(home.aboutTitle)} />
            <Lines text={t(home.aboutText)} className="lead" />
            <ul className="checks">
              {home.checks.map((c, i) => (
                <Reveal as="li" key={i} delay={i * 140} variant="right"><FaCheckCircle />{t(c)}</Reveal>
              ))}
            </ul>
            <Reveal className="btn-row"><Link to="/about" className="btn btn-teal">{t(ui.learn)} <FiArrowRight /></Link></Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec sand">
        <div className="container">
          <SectionHead tag={t(home.svcTag)} title={t(home.svcTitle)} />
          <div className="svc-g">
            {home.services.map((s, i) => {
              const Ic = svcIcons[s.k];
              return (
                <Reveal as="article" className="svc" key={s.k} delay={(i % 3) * 110}>
                  <span className="svc-ic"><Ic /></span>
                  <h3>{t(s.title)}</h3>
                  <p>{t(s.text)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Marquee className="green-band" items={[t(brand.motto), t(brand.mottoMean)]} speed={42} />

      {/* VIDEO */}
      <section className="sec dark">
        <div className="container split2 rev">
          <div className="copy">
            <Reveal className="eyebrow light">{t(home.vidTag)}</Reveal>
            <SplitText as="h2" text={t(home.vidTitle)} />
            <Lines text={t(home.vidText)} className="lead" />
            <Reveal className="btn-row"><Link to="/gallery" className="btn btn-green">{t(ui.photos)} / {t(ui.videos)} <FiArrowRight /></Link></Reveal>
          </div>
          <Reveal variant="right" className="vid-frame">
            <img src="/assets/74.jpeg" />
          </Reveal>
        </div>
      </section>

      {/* MOMENTS CAROUSEL */}
      <section className="sec">
        <div className="container">
          <SectionHead tag={t(home.momTag)} title={t(home.momTitle)} />
          <Reveal>
            <Carousel
              items={moments}
              render={(e) => (
                <article className="mom">
                  <div className="mom-img"><Img n={e.img} alt={t(e.title)} /></div>
                  <div className="mom-b">
                    <span className="mom-tag">{t(cats[e.cat])}</span>
                    <time><FaRegCalendarAlt /> {fmtDate(e.d, lang)}</time>
                    <h3>{t(e.title)}</h3>
                    <p>{t(e.text)}</p>
                  </div>
                </article>
              )}
            />
          </Reveal>
          <Reveal className="c-row"><Link to="/activities" className="btn btn-teal">{t(ui.viewAll)} <FiArrowRight /></Link></Reveal>
        </div>
      </section>

      {/* AMRUTHA TEASER */}
      <section className="sec am">
        <div className="container split2">
          <div className="copy">
            <Reveal className="eyebrow light">{t(home.amTag)}</Reveal>
            <SplitText as="h2" text={t(home.amTitle)} />
            <Lines text={t(home.amText)} className="lead" />
            <div className="facts">
              {home.amFacts.map((f, i) => (
                <Reveal key={i} delay={i * 110} variant="zoom" className="fact"><b>{f.v}</b><span>{t(f.l)}</span></Reveal>
              ))}
            </div>
            <Reveal className="btn-row"><Link to="/amrutha-sadanam" className="btn btn-green">{t(ui.learn)} <FiArrowRight /></Link></Reveal>
          </div>
          <Reveal variant="right" className="arch-wrap light">
            <div className="arch">
             <AutoPauseVideo src={video(2)} controls playsInline preload="metadata" aria-label={t(ui.nav.amrutha)} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* GIVE */}
      <section className="sec">
        <div className="container">
          <SectionHead tag={t(home.giveTag)} title={t(home.giveTitle)} text={t(home.giveText)} />
          <div className="give-g">
            <div className="ways">
              {home.ways.map((w, i) => {
                const Ic = wayIcons[w.k];
                return (
                  <Reveal className="way" key={w.k} delay={i * 100} variant="left">
                    <span><Ic /></span>
                    <div><h3>{t(w.title)}</h3><p>{t(w.text)}</p></div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal variant="right"><BankCard /></Reveal>
          </div>
        </div>
      </section>

      {/* SUPPORTERS */}
      <section className="sec sand slim">
        <div className="container"><SectionHead tag={t(home.supTag)} title={t(home.supTitle)} /></div>
        <Marquee className="sup" items={supporters.map((x) => t(x))} speed={60} />
      </section>
    </>
  );
}