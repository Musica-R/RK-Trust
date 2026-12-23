import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaHandHoldingHeart, FaLandmark, FaInstagram } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { useLang } from '../context/LangContext';
import { brand, ui, footer, home } from '../data/content';
import { bank, contact, navLinks } from '../data/site';
import Reveal from './Reveal';
import Marquee from './Marquee';

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="ft">
      <div className="ft-cta">
        <div className="container ft-cta-in">
          <Reveal>
            <h2>{t(footer.ctaTitle)}</h2>
            <p>{t(brand.motto)}: {t(brand.mottoMean)}</p>
          </Reveal>
          <Reveal variant="right"><Link to="/donate" className="btn btn-dark"><FaHandHoldingHeart /> {t(ui.donate)}</Link></Reveal>
        </div>
      </div>

      <Marquee className="ft-mq" speed={50} items={[t(brand.motto), t(brand.mottoMean), t(brand.short), t(brand.name)]} />

      <div className="container ft-grid">
        <div className="ft-col ft-about">
          <Link to="/" className="brand">
            <span
              className="brand-ic"
              style={{ background: '#fff', overflow: 'hidden', padding: 0 }}
            >
              <img
                src="/assets/logo.jpg"
                alt={t(brand.name)}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </span>
            <span className="brand-t"><b>{t(brand.name)}</b><small>{t(brand.short)}</small></span>
          </Link>
          <p>{t(footer.about)}</p>
          <p className="ft-aff"><FaLandmark /> {t(footer.affil)}</p>
          <div className="ft-soc">
            <a href={`tel:+91${contact.phones[0]}`} aria-label="Call"><FaPhoneAlt /></a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={`mailto:${contact.email}`} aria-label="Email"><FaEnvelope /></a>
            <a href={contact.mapLink} target="_blank" rel="noreferrer" aria-label="Map"><FaMapMarkerAlt /></a>
          </div>
        </div>

        <div className="ft-col">
          <h4>{t(ui.quick)}</h4>
          <ul>
            {navLinks.map(([to, k]) => (<li key={to}><Link to={to}><FiArrowRight /> {t(ui.nav[k])}</Link></li>))}
            <li><Link to="/donate"><FiArrowRight /> {t(ui.nav.donate || ui.donate)}</Link></li>
          </ul>
        </div>

        <div className="ft-col">
          <h4>{t(ui.ourWork)}</h4>
          <ul>
            {home.services.map((s) => (<li key={s.k}><Link to="/mathrusadanam"><FiArrowRight /> {t(s.title)}</Link></li>))}
          </ul>
        </div>

        <div className="ft-col">
          <h4>{t(ui.reach)}</h4>
          <ul className="ft-ct">
            <li><FaMapMarkerAlt /><span>{t(contact.address)}</span></li>
            <li><FaPhoneAlt /><span><a href={`tel:+91${contact.phones[0]}`}>{contact.phones[0]}</a>, <a href={`tel:+91${contact.phones[1]}`}>{contact.phones[1]}</a><br />{contact.landline}</span></li>
            <li><FaEnvelope /><span><a href={`mailto:${contact.email}`}>{contact.email}</a></span></li>
          </ul>
          <div className="ft-bank">
            <small>{t(ui.giveHere)}</small>
            <b>{bank.account}</b>
            <span>{bank.ifsc} • {t(bank.bank)}, {t(bank.branch)}</span>
          </div>
        </div>
      </div>

      <div className="ft-bar">
        <div className="container ft-bar-in">
          <span>© {new Date().getFullYear()} {t(brand.name)}. {t(ui.rights)}</span>
          <span>{t(ui.registered)}</span>
        </div>
      </div>
    </footer>
  );
}