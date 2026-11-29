import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Backdrop from '../Backdrop';
import { useSettings } from '../settings';
import { kes, prettyPhone, usePageTitle } from '../lib';
import { Marquee, Pop, Tape } from '../ui';
import { BurnerHalo, PhoneIcon } from '../art';
import { posts } from '../blog';
import { PostCard } from './Blog';

const services = [
  { index: '01 / EXCHANGE', title: ['Empty in.', 'Full out.'], text: 'Bring in your empty cylinder and swap it for a full one.', to: '/products', icon: '↻' },
  { index: '02 / PURCHASE', title: ['Get your', 'first cylinder.'], text: 'Starting out? Buy a full cylinder, regulator and burner in one stop.', to: '/products', icon: '+' },
  { index: '03 / DELIVERY', title: ['Gas to', 'your door.'], text: 'Pick your branch to see delivery fees and times for your area.', to: '/delivery', icon: '➜' },
];

/** Sets --mx / --my (-1 to 1) on the hero so its layers drift at different speeds when the mouse moves. */
function useDepth(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', x.toFixed(3));
        el.style.setProperty('--my', y.toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => { el.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, [ref]);
}

export default function Home() {
  usePageTitle();
  const { branches, business, sizes } = useSettings();
  const hero = useRef<HTMLElement>(null);
  useDepth(hero);

  const phone = prettyPhone(business.phone);
  const priceTape = sizes.map((s) => (
    <span className="tag-price" key={s.kg}><b>{s.kg}</b> KG REFILL <i>{kes(s.refill)}</i></span>
  ));

  return (
    <>
      <section className="hero" id="home" data-scroll-color="#F6D06E" ref={hero}>
        <Backdrop variant="hero" />

        {/* back layer: the big type */}
        <p className="hero-eyebrow"><Pop>Your home. Your energy. Our promise.</Pop></p>
        <h1 className="hero-bigtype"><Pop>Let’s keep<br />things<br /><em>cooking.</em></Pop></h1>

        {/* middle layer: the subject */}
        <div className="hero-stage">
          <div className="hero-halo" aria-hidden="true"><BurnerHalo /></div>
          <img
          className="hero-cyl"
          src="/hero/cylinder.png"
          alt="LPG gas cylinder"
           />
        </div>

        {/* front layer: the buttons */}
        <div className="hero-front">
          <p className="hero-description">
            Everyday energy for the things that matter. Get your LPG, exchange your cylinder and keep your kitchen moving with County Gas.
          </p>
          <div className="hero-actions">
            <Link className="button button-ink" to="/order">Order gas <span>↗</span></Link>
            <a className="button button-call" href={`tel:${business.phone}`}><PhoneIcon /><span>Call <b>{phone}</b></span></a>
          </div>
          <p className="hero-links">
            <Link to="/products">See prices <span>→</span></Link>
            <Link to="/reviews">What customers say <span>→</span></Link>
          </p>
        </div>

      </section>

      <section className="services section-pad" data-scroll-color="#F7EFDC">
        <Backdrop variant="services" />
        <Marquee variant="stencil" sep="cylinder" items={['Exchange', 'Delivery', 'Refill', 'New cylinders', 'Good energy']} />
        <div className="services-heading">
          <p className="eyebrow">How can we help?</p>
          <h2>We keep<br />things <em>flowing.</em></h2>
        </div>
        <div className="service-list">
          {services.map((s) => (
            <Link key={s.index} to={s.to} className="service-item">
              <span className="service-icon">{s.icon}</span>
              <div>
                <span className="service-index">{s.index}</span>
                <h3>{s.title[0]}<br />{s.title[1]}</h3>
                <p>{s.text}</p>
              </div>
              <span className="service-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="branches section-pad" data-scroll-color="#0E3A29">
        <Backdrop variant="branches" />
        <div className="branches-art">
          <div className="branch-big-type">Close<br />to<br /><em>you.</em></div>
          <div className="branch-circle">{branches.length}<br /><span>BRANCHES</span></div>
        </div>
        <div className="branches-copy">
          <p className="eyebrow">Wherever you are</p>
          <h2>Good gas<br />is <em>nearby.</em></h2>
          <p>{branches.map((b) => b.name).join(', ')}. Choose your branch for hours, delivery fees and directions.</p>
          <Link className="button button-dark" to="/contact">Find your branch <span>↗</span></Link>
        </div>
      </section>

      <section className="journal section-pad" data-scroll-color="#F7EFDC">
        <Backdrop variant="intro" />
        <Tape words={['Empty in', 'Full out', 'Refill', 'Exchange', 'Delivered']} prices={priceTape} />
        <div className="journal-head">
          <div>
            <p className="eyebrow">From the journal</p>
            <h2>Good energy, <em>explained.</em></h2>
          </div>
          <Link className="text-link" to="/blog">All articles <span>→</span></Link>
        </div>
        <div className="journal-grid">
          {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
