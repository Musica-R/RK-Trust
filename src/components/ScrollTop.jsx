import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaArrowUp, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { contact } from '../data/site';

export default function ScrollTop() {
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <div className="fab">
      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="fab-btn fab-wa"
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
      </a>
      <a href={`tel:+91${contact.phones[0]}`} className="fab-btn fab-call" aria-label="Call">
        <FaPhoneAlt />
      </a>
      <button
        type="button"
        className={`totop ${show ? 'on' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <FaArrowUp />
      </button>
    </div>
  );
}