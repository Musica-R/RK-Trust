import { useCallback, useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import { useLang } from '../context/LangContext';
import { ui } from '../data/content';
import { GALLERY, VIDEOS, video } from '../data/images';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Reveal from '../components/Reveal';

const heroTitle = { en: 'Gallery', ml: 'ഗാലറി' };
const heroSub = { en: 'Faces, festivals and everyday moments from Mathrusadanam.', ml: 'മാതൃസദനത്തിലെ മുഖങ്ങളും ആഘോഷങ്ങളും ദൈനംദിന നിമിഷങ്ങളും.' };
const PAGE = 24;

export default function Gallery() {
  const { t } = useLang();
  const [tab, setTab] = useState('photos');
  const [shown, setShown] = useState(PAGE);
  const [lb, setLb] = useState(null);

  const step = useCallback((d) => setLb((i) => (i === null ? i : (i + d + GALLERY.length) % GALLERY.length)), []);
  useEffect(() => {
    if (lb === null) return undefined;
    const k = (e) => { if (e.key === 'Escape') setLb(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [lb, step]);

  return (
    <>
      <PageHero title={heroTitle} sub={heroSub} bg={12} />
      <section className="sec">
        <div className="container">
          <div className="chips">
            <button type="button" className={tab === 'photos' ? 'on' : ''} onClick={() => setTab('photos')}>{t(ui.photos)}</button>
            <button type="button" className={tab === 'videos' ? 'on' : ''} onClick={() => setTab('videos')}>{t(ui.videos)}</button>
          </div>

          {tab === 'photos' ? (
            <>
              <div className="gal">
                {GALLERY.slice(0, shown).map((n, i) => (
                  <Reveal key={n} className="gal-i" variant="zoom" delay={(i % 4) * 60}>
                    <button type="button" onClick={() => setLb(i)} aria-label={`Photo ${n}`}><Img n={n} alt="" hideOnError /></button>
                  </Reveal>
                ))}
              </div>
              {shown < GALLERY.length && (
                <div className="c-row"><button type="button" className="btn btn-teal" onClick={() => setShown((s) => s + PAGE)}>{t(ui.loadMore)}</button></div>
              )}
            </>
          ) : (
            <div className="vid-g">
              {VIDEOS.map((n, i) => (
                <Reveal key={n} className="vid-frame" delay={i * 100} variant="zoom"><video src={video(n)} controls playsInline preload="metadata" /></Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {lb !== null && (
        <div className="lb" role="dialog" aria-modal="true" onClick={() => setLb(null)}>
          <button type="button" className="lb-x" aria-label={t(ui.close)} onClick={() => setLb(null)}><FiX /></button>
          <button type="button" className="lb-n prev" aria-label={t(ui.prev)} onClick={(e) => { e.stopPropagation(); step(-1); }}><FiChevronLeft /></button>
          <div onClick={(e) => e.stopPropagation()}><Img n={GALLERY[lb]} alt="" eager /></div>
          <button type="button" className="lb-n next" aria-label={t(ui.next)} onClick={(e) => { e.stopPropagation(); step(1); }}><FiChevronRight /></button>
        </div>
      )}
    </>
  );
}
