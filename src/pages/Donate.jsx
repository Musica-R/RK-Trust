import { FaUtensilSpoon, FaBed, FaHammer, FaRupeeSign, FaCheckCircle } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { donate, home } from '../data/content';
import { bank, supporters } from '../data/site';
import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import { SplitText, Lines } from '../components/TextFx';
import BankCard from '../components/BankCard';
import Marquee from '../components/Marquee';

const wayIcons = { meal: FaUtensilSpoon, room: FaBed, build: FaHammer, money: FaRupeeSign };

const soundSystemGift = {
  i: { en: 'Sound system', ml: 'സൗണ്ട് സിസ്റ്റം' },
  f: { en: 'Sri. Madhavan Kalpathy', ml: 'ശ്രീ. മാധവൻ കൽപ്പാത്തി' },
};

export default function Donate() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={donate.hero} sub={donate.heroSub} bg="/assets/don.jpeg" />

      <section className="sec">
        <div className="container">
          <SectionHead title={t(donate.waysTitle)} text={t(home.giveText)} />
          <div className="svc-g four">
            {home.ways.map((w, i) => {
              const Ic = wayIcons[w.k];
              return (
                <Reveal as="article" className="svc" key={w.k} delay={i * 100}>
                  <span className="svc-ic"><Ic /></span><h3>{t(w.title)}</h3><p>{t(w.text)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="container split2">
          <div className="copy">
            <Reveal className="eyebrow">{t(donate.bankTag)}</Reveal>
            <SplitText as="h2" text={t(donate.bankTitle)} />
            <Lines text={t(donate.bankText)} className="lead" />
            <p>
              <strong>{t({ en: 'Trust Registration No.', ml: 'ട്രസ്റ്റ് രജിസ്ട്രേഷൻ നമ്പർ' })}:</strong> 127/IV/2014
              <br />
              <strong>{t({ en: 'Building No.', ml: 'കെട്ടിട നമ്പർ' })}:</strong> 2/752
            </p>
            <h3>{t(donate.annaTitle)}</h3>
            <ul className="checks">{donate.annaRules.map((r, i) => <li key={i}><FaCheckCircle />{t(r)}</li>)}</ul>
            <figure style={{ marginTop: 24, maxWidth: 280 }}>
              <img src="/assets/upi-qr.jpg" alt={`UPI QR code, ${bank.upi}`} loading="lazy" style={{ width: '100%', borderRadius: 12 }} />
              <figcaption>{t(donate.upiTitle)}<br /><strong style={{ overflowWrap: 'anywhere' }}>{bank.upi}</strong></figcaption>
            </figure>
          </div>
          <Reveal variant="right"><BankCard /></Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <SectionHead tag={t(donate.giftsTag)} title={t(donate.giftsTitle)} />
          <div className="gift-g">
            {[...donate.gifts, soundSystemGift].map((g, i) => (
              <Reveal className="gift" key={i} delay={(i % 3) * 90}><b>{t(g.i)}</b><span>{t(g.f)}</span></Reveal>
            ))}
          </div>
          <div className="grid-2 names">
            <Reveal className="note-card" variant="left">
              <h3>{t(donate.monthlyLabel)}</h3>
              <p>{donate.monthly.map((n) => t(n)).join(' • ')}</p>
            </Reveal>
            <Reveal className="note-card tint" variant="right">
              <h3>{t(donate.riceLabel)}</h3>
              <p>{donate.rice.map((n) => t(n)).join(' • ')}</p>
            </Reveal>
          </div>
        </div>
        <Marquee className="sup" items={supporters} speed={60} />
      </section>
    </>
  );
}