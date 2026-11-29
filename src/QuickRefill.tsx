import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSettings } from './settings';

const KEY = 'cg-quick-refill';
const hidden = (p: string) => p === '/order' || p === '/track' || p.startsWith('/admin');

/** A small pop-up sheet for people who just need a refill. Shows once per visit, never on checkout or admin. */
export default function QuickRefill() {
  const { pathname } = useLocation();
  const { sizes, business } = useSettings();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (hidden(pathname)) return;
    try { if (sessionStorage.getItem(KEY)) return; } catch { /* storage blocked: show anyway */ }
    const t = window.setTimeout(() => setOpen(true), 9000);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const dismiss = () => {
    setOpen(false);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
  };

  if (!open) return null;
  return (
    <aside className="quick-refill" aria-label="Quick refill">
      <span className="qr-badge">{'\u2726'} REFILL</span>
      <button type="button" className="qr-close" aria-label="Close" onClick={dismiss}>{'\u00d7'}</button>
      <p className="qr-title">Running low?</p>
      <p className="qr-text">Pick your cylinder and we&rsquo;ll line it up.</p>
      <div className="qr-sizes">
        {sizes.map((s) => (
          <Link key={s.kg} to={`/order?size=${s.kg}&type=refill`} onClick={dismiss}><b>{s.kg}</b><small>KG</small></Link>
        ))}
      </div>
      <a className="qr-call" href={`tel:${business.phone}`}>or call {business.phone}</a>
    </aside>
  );
}
