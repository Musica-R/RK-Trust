import { Link } from 'react-router-dom';
import { FaUtensils, FaUserMd, FaOm, FaSpa, FaUsers, FaHandHoldingHeart, FaCheckCircle, FaRegCalendarAlt, FaUtensilSpoon, FaBed, FaHammer, FaRupeeSign } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { useLang } from '../context/LangContext';
import { brand, ui, home, events, cats } from '../data/content';
import { supporters } from '../data/site';
import { video } from '../data/images';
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
// photos shown in the "Life at Mathrusadanam" mosaic; captions come from the matching event
const lifeShots = [14, 53, 66, 86].map((n) => events.find((e) => e.img === n)).filter(Boolean);

export default function Home() {
  const { t, lang } = useLang();
  return (
    <>
      {/* HERO */}
      <section className="hx">
        <div className="hx-photo">
          <img src="/images/9.jpg" alt={t(brand.short)} fetchPriority="high" />
        </div>
        <div className="container">
          <div className="hx-txt">
            <Reveal className="eyebrow light">{t(home.eyebrow)}</Reveal>
            <SplitText as="h1" className="hx-h" text={t(home.title)} delay={150} step={90} />
            <Lines className="hx-p" text={t(home.sub)} delay={500} step={180} />
            <Reveal delay={800} className="btn-row">
              <Link to="/donate" className="btn btn-green"><FaHandHoldingHeart /> {t(ui.donate)}</Link>
              <Link to="/mathrusadanam" className="btn btn-ghost">{t(ui.explore)} <FiArrowRight /></Link>
            </Reveal>
            <p className="hx-motto"><b>{t(brand.motto)}</b> {t(brand.mottoMean)}</p>
          </div>
        </div>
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
            <div className="arch"><Img n={36} alt={t(brand.short)} /></div>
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
          <div className="ring">
            <Reveal variant="zoom" className="ring-photo"><Img n={25} alt={t(brand.short)} /></Reveal>
            {[home.services.slice(0, 3), home.services.slice(3)].map((side, col) => (
              <ul className={`ring-side ${col ? 'ring-r' : 'ring-l'}`} key={col}>
                {side.map((s, i) => {
                  const Ic = svcIcons[s.k];
                  return (
                    <Reveal as="li" className="ring-item" key={s.k} delay={i * 110}>
                      <span className="ring-ic" aria-hidden="true"><Ic /></span>
                      <div>
                        <h3>{t(s.title)}</h3>
                        <p>{t(s.text)}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ANNAM BRAHMA: banana leaf banner, after "How we care" */}
      <section className="annam">
        <div className="container">
          <Reveal variant="zoom" className="annam-leaf">
            <span className="annam-seal" aria-hidden="true"><FaUtensils /></span>
            <div className="annam-body">
              <h2 className="annam-title">{t({ en: 'Annam Brahma', ml: 'അന്നം ബ്രഹ്മം' })}</h2>
              <p className="annam-mean">{t({ en: 'Food is divine', ml: 'അന്നം ദൈവമാണ്' })}</p>
              <p className="annam-text">{t({ en: 'Sponsor one day of Annadanam for ₹5,000.', ml: '₹5,000 നൽകി ഒരു ദിവസത്തെ അന്നദാനം ഏറ്റെടുക്കാം.' })}</p>
            </div>
            <Link to="/donate" className="btn annam-btn"><FaHandHoldingHeart /> {t({ en: 'Sponsor Annadanam', ml: 'അന്നദാനം നൽകാം' })}</Link>
          </Reveal>
        </div>
      </section>

      <Marquee className="green-band" items={[t(brand.motto), t(brand.mottoMean)]} speed={42} />

      {/* LIFE: photo mosaic */}
      <section className="sec dark">
        <div className="container">
          <div className="life-head">
            <div>
              <Reveal className="eyebrow light">{t(home.vidTag)}</Reveal>
              <SplitText as="h2" text={t(home.vidTitle)} />
            </div>
            <div>
              <Lines text={t(home.vidText)} className="lead" />
              <Reveal className="btn-row"><Link to="/gallery" className="btn btn-green">{t(ui.photos)} / {t(ui.videos)} <FiArrowRight /></Link></Reveal>
            </div>
          </div>
          <div className="life-grid">
            <Reveal variant="zoom" className="life-tile life-big"><Img n={74} alt={t(home.vidTag)} /></Reveal>
            {lifeShots.map((e, i) => (
              <Reveal as="figure" variant="zoom" className="life-tile" key={e.img} delay={(i + 1) * 90}>
                <Img n={e.img} alt={t(e.title)} />
                <figcaption>{t(e.title)}</figcaption>
              </Reveal>
            ))}
          </div>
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
        <div className="container">
          <ul className="sup-list">
            {supporters.map((x, i) => (
              <Reveal as="li" key={x.en} delay={(i % 3) * 90}>
                <FaSpa aria-hidden="true" />
                <span>{t(x)}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}