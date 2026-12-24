import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext';
import { ui } from '../data/content';
import { SplitText, Lines } from './TextFx';
import Img from './Img';

export default function PageHero({ title, sub, bg = 5 }) {
  const { t } = useLang();
  return (
    <section className="phero">
      {typeof bg === 'string'
        ? <img src={bg} alt="" className="phero-bg" />
        : <Img n={bg} alt="" className="phero-bg" eager hideOnError />}
      <div className="phero-shade" />
      <div className="container phero-in">
        <nav className="crumb" aria-label="Breadcrumb"><Link to="/">{t(ui.home)}</Link><span>/</span><b>{t(title)}</b></nav>
        <SplitText as="h1" text={t(title)} delay={150} step={90} />
        <Lines text={t(sub)} delay={500} className="phero-p" />
      </div>
    </section>
  );
}