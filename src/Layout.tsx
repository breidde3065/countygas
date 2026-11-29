import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import type { Branch, Business } from './data';
import { useSettings } from './settings';
//import { useBranch, waLink } from './lib';
import ScrollBackground from './ScrollBackground';
import { FlameMark, PhoneIcon } from './art';
import { prettyPhone } from './lib';

const links = [
  { to: '/products', label: 'Products' },
  { to: '/delivery', label: 'Delivery' },
  { to: '/safety', label: 'Safety' },
  { to: '/about', label: 'About' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

const buildSchema = (business: Business, branches: Branch[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: business.name,
  email: business.email,
  sameAs: business.socials.map((s) => s.href),
  department: branches.map((b) => ({
    '@type': 'LocalBusiness',
    name: `${business.name} ${b.name}`,
    telephone: b.phone,
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.query)}`,
  })),
});

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { pathname } = useLocation();
  //const { branch } = useBranch();
  const { business, branches, brands } = useSettings();
  const schema = buildSchema(business, branches);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Keep focused fields visible above the on-screen keyboard and hide the fixed bar while typing.
  useEffect(() => {
    const isField = (t: EventTarget | null): t is HTMLElement => t instanceof HTMLElement && t.matches('input, select, textarea');
    const onIn = (e: FocusEvent) => {
      if (!isField(e.target)) return;
      const el = e.target;
      document.body.classList.add('typing');
      window.setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300);
    };
    const onOut = () => document.body.classList.remove('typing');
    document.addEventListener('focusin', onIn);
    document.addEventListener('focusout', onOut);
    return () => {
      document.removeEventListener('focusin', onIn);
      document.removeEventListener('focusout', onOut);
    };
  }, []);

  //const phone = branch?.phone ?? business.phone;
  //const whatsapp = branch?.whatsapp ?? business.whatsapp;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ScrollBackground />
      {business.announcement && (
        <div className="announcement">
          <FlameMark className="announcement-flame" />
          {business.announcement}
          <FlameMark className="announcement-flame" />
        </div>
      )}

      <header className={`site-header${stuck ? ' is-stuck' : ''}${menuOpen ? ' menu-is-open' : ''}`}>
        <Link className="brand" to="/" aria-label="County Gas home">
          <FlameMark className="brand-flame" />
          <span className="brand-name">County<em>Gas</em></span>
        </Link>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
          ))}
          <Link className="nav-cta" to="/order">Order gas <span>↗</span></Link>
        </nav>
        <div className="header-actions">
          <a className="call-pill" href={`tel:${business.phone}`} aria-label={`Call County Gas on ${prettyPhone(business.phone)}`}>
            <span className="call-icon"><PhoneIcon /></span>
            <span className="call-text"><small>Call us</small><strong>{prettyPhone(business.phone)}</strong></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <p className="footer-sign">Good energy,<br /><em>close by.</em></p>
        <div className="footer-grid">
          <div>
            <p className="footer-title">{business.name.toUpperCase()}</p>
            <p>{business.pitch}</p>
            <p><a href={`tel:${business.phone}`}>{prettyPhone(business.phone)}</a><br /><a href={`mailto:${business.email}`}>{business.email}</a></p>
          </div>
          <div>
            <p className="footer-title">PAGES</p>
            {links.map((l) => (<Link key={l.to} to={l.to}>{l.label.charAt(0) + l.label.slice(1).toLowerCase()}</Link>))}
            <Link to="/order">Order</Link>
          </div>
          <div>
            <p className="footer-title">FOLLOW US</p>
            {business.socials.map((s) => (<a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>))}
          </div>
        </div>
        <p className="footer-disclaimer">
          <strong>Disclaimer.</strong> County Gas is strictly a distributor of liquefied petroleum gas (LPG) and related accessories. We do not manufacture, refine or fill LPG, and we do not own the brands we distribute. Cylinders, gas and accessories are supplied by licensed marketers and manufacturers. {brands.length > 0 ? `Brand names and trademarks, including ${brands.join(', ')}, ` : 'Brand names and trademarks '}belong to their respective owners, and their use on this website does not imply affiliation, sponsorship or endorsement. Product warranties, quality and manufacturing responsibility remain with the respective manufacturer or brand owner. Availability, brands and prices vary by branch and are confirmed when your order is accepted. Customers are responsible for the safe installation, storage and use of cylinders and appliances in line with the manufacturer’s instructions and applicable regulations. Content on this website, including articles, is general guidance only and is not professional advice.
        </p>
        <small>© {new Date().getFullYear()} {business.name.toUpperCase()}. ALL RIGHTS RESERVED.</small>
      </footer>
        {pathname !== '/order' && !pathname.startsWith('/admin') &&
         <Link className="fab-order" to="/order">Order</Link>}
{/*       <nav className="mobile-bar" aria-label="Quick actions">
        <a href={`tel:${phone}`}>CALL</a>
        <a href={waLink(whatsapp, 'Hello, I need gas.')} target="_blank" rel="noopener noreferrer">WHATSAPP</a>
        <Link to="/order">ORDER</Link>
        <Link to="/track">Track an order</Link>
      </nav--!>  */}
    </>
  );
}
