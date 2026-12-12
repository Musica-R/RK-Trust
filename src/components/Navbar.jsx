import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaHandHoldingHeart } from 'react-icons/fa';
import { FiMenu, FiX } from 'react-icons/fi';
import { useLang } from '../context/LangContext';
import { brand, ui } from '../data/content';
import { navLinks } from '../data/site';

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const f = () => setSc(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`nav ${sc ? 'sc' : ''}`}>
      <div className="container nav-in">
        <Link to="/" className="brand" aria-label={t(brand.name)}>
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
          <span className="brand-t">
            <b>{t(brand.name)}</b>
            <small>{t(brand.short)}</small>
          </span>
        </Link>

        <div className={`scrim ${open ? 'on' : ''}`} onClick={() => setOpen(false)} />
        <nav className={`menu ${open ? 'open' : ''}`} aria-label="Main">
          {navLinks.map(([to, key]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{t(ui.nav[key])}</NavLink>
          ))}
          <Link to="/donate" className="btn btn-green btn-sm menu-donate"><FaHandHoldingHeart /> {t(ui.donate)}</Link>
        </nav>

        <div className="nav-r">
          <div className="lang" role="group" aria-label="Language">
            <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button type="button" className={lang === 'ml' ? 'on' : ''} onClick={() => setLang('ml')}>മല</button>
          </div>
          <Link to="/donate" className="btn btn-green btn-sm nav-donate"><FaHandHoldingHeart /> {t(ui.donate)}</Link>
          <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}