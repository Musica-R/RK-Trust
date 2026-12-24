import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { useLang } from '../context/LangContext';
import { contactPage as c, ui } from '../data/content';
import { contact } from '../data/site';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { SplitText, Lines } from '../components/TextFx';

export default function Contact() {
  const { t } = useLang();
  const [f, setF] = useState({ name: '', tel: '', email: '', msg: '' });
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const text = [
      t(c.subject),
      '',
      `${t(c.name)}: ${f.name}`,
      `${t(c.tel)}: ${f.tel}`,
      f.email && `${t(c.email)}: ${f.email}`,
      '',
      f.msg,
    ].filter((line, i) => i !== 4 || line).join('\n');
    // contact.whatsapp is https://wa.me/919447775408 (see data/site.js)
    window.open(`${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };
  return (
    <>
      <PageHero title={c.hero} sub={c.heroSub} bg={31} />
      <section className="sec">
        <div className="container grid-2 ct-g">
          <div>
            <div className="ct-cards">
              <Reveal className="ct-card" delay={0}><FaMapMarkerAlt /><div><h3>{t(c.addr)}</h3><p>{t(contact.address)}</p></div></Reveal>
              <Reveal className="ct-card" delay={100}><FaPhoneAlt /><div><h3>{t(c.phone)}</h3><p><a href={`tel:+91${contact.phones[0]}`}>{contact.phones[0]}</a> • <a href={`tel:+91${contact.phones[1]}`}>{contact.phones[1]}</a><br />{contact.landline}</p></div></Reveal>
              <Reveal className="ct-card" delay={200}><FaEnvelope /><div><h3>{t(c.mail)}</h3><p><a href={`mailto:${contact.email}`}>{contact.email}</a></p></div></Reveal>
              <Reveal className="ct-card" delay={300}><FaWhatsapp /><div><h3>{t(ui.whatsapp)}</h3><p><a href={contact.whatsapp} target="_blank" rel="noreferrer">+91 {contact.phones[0]}</a></p></div></Reveal>
            </div>
            <Lines text={t(c.visit)} className="lead" />
          </div>
          <Reveal variant="right">
            <form className="form" onSubmit={submit}>
              <h3>{t(c.formTitle)}</h3>
              <input required placeholder={t(c.name)} aria-label={t(c.name)} value={f.name} onChange={on('name')} />
              <div className="two"><input required type="tel" placeholder={t(c.tel)} aria-label={t(c.tel)} value={f.tel} onChange={on('tel')} /><input type="email" placeholder={t(c.email)} aria-label={t(c.email)} value={f.email} onChange={on('email')} /></div>
              <textarea required rows="5" placeholder={t(c.msg)} aria-label={t(c.msg)} value={f.msg} onChange={on('msg')} />
              <button type="submit" className="btn btn-green"><FaWhatsapp /> {t(c.send)}</button>
            </form>
          </Reveal>
        </div>
        <div className="container map-w">
          <Reveal variant="zoom">
            <iframe title="Map" src={contact.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <a className="btn btn-teal" href={contact.mapLink} target="_blank" rel="noreferrer">{t(c.openMap)}</a>
          </Reveal>
        </div>
      </section>
    </>
  );
}