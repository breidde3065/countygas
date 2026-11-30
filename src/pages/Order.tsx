import { useState,useEffect } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, buildStatic, useCatalog } from '../api';
import { useSettings } from '../settings';
import { kes, usePageTitle,waLink } from '../lib';
import { PageHead } from '../ui';
//import { business } from '../data';




type Kind = 'refill' | 'fresh';
type Line = { id: number; size: string; kind: Kind | ''; qty: number; brand: string };

type Errors = Partial<Record<'name' | 'phone' | 'location' | 'brand', string>>;
type Option = { value: string; title: string; text?: string };
type Receipt = { ref: string; mode: 'delivery' | 'pickup'; lines: { label: string; amount: number }[]; total: number; deliveryFee: number };

let nextId = 1;
const normalisePhone = (v: string) => v.replace(/[\s-]/g, '');
const validPhone = (v: string) => /^(?:\+?254|0)?[17]\d{8}$/.test(normalisePhone(v));
const complete = (l: Line) => !!(l.size && l.brand && l.kind);
const label = (l: Line) => `${l.qty} x ${l.size} kg ${l.kind === 'refill' ? 'refill' : 'new cylinder'}${l.brand ? ` (${l.brand})` : ''}`;


function Field({ id, label: text, error, hint, children }: { id: string; label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{text}</label>
      {children}
      {hint && !error && <p className="field-hint" id={`${id}-note`}>{hint}</p>}
      {error && <p className="field-error" id={`${id}-note`} role="alert">{error}</p>}
    </div>
  );
}

function Choices({ name, label: text, value, onChange, options, compact }: {
  name: string; label: string; value: string; onChange: (v: string) => void; options: Option[]; compact?: boolean;
}) {
  return (
    <fieldset className="choice-set">
      <legend>{text}</legend>
      <div className={`choices${compact ? ' compact' : ''}`}>
        {options.map((o) => (
          <label key={o.value} className="choice">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span className="choice-body"><strong>{o.title}</strong>{o.text && <span>{o.text}</span>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Stepper({ id, value, onChange }: { id: string; value: number; onChange: (n: number) => void }) {
  return (
    <div className="stepper">
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <input id={id} type="number" inputMode="numeric" min={1} max={20} value={value} onChange={(e) => onChange(Number(e.target.value) || 1)} />
      <button type="button" aria-label="Increase quantity" disabled={value >= 20} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}

export default function Order() {
  usePageTitle('Order');
  const { business, sizes, brands } = useSettings();
  const catalog = useCatalog();
//  const stockBrandsFor = (size: string) =>
//  Array.from(new Set([...brands, ...catalog.filter((p) => !p.id.startsWith('static') && p.inStock && p.category === 'cylinder' && p.size === size && p.brand?.trim()).map((p) => p.brand.trim())])).sort((x, y) => x.localeCompare(y));
  const [params] = useSearchParams();
  const brandList = Array.from(new Map([...brands, ...catalog.filter((p) => !p.id.startsWith('static') && p.inStock && p.category === 'cylinder').map((p) => p.brand ?? '')]
  .map((b) => b.trim()).filter(Boolean).map((b) => [b.toLowerCase(), b])).values()).sort((x, y) => x.localeCompare(y));
 const priceOf = (l: Line) => {
  if (!l.size || !l.brand || !l.kind) return 0;
  const match = catalog.find((p) => !p.id.startsWith('static') && p.inStock && p.category === 'cylinder' && p.size === l.size && (p.brand ?? '').trim().toLowerCase() === l.brand.trim().toLowerCase());
  const base = sizes.find((x) => x.kg === l.size) ?? sizes[0];
  if (match) return l.kind === 'refill' ? (match.refillPrice ?? base.refill) : match.price;
  return l.kind === 'refill' ? base.refill : base.fresh;
};

  const accessoryList = (() => {
    const live = catalog.filter((p) => p.category === 'accessory' && p.inStock);
    return live.length ? live : buildStatic(sizes).filter((p) => p.category === 'accessory');
  })();
  const [acc, setAcc] = useState<Record<string, number>>({});
  const setAccQty = (id: string, n: number) => setAcc((a) => ({ ...a, [id]: Math.min(10, Math.max(0, n)) }));
  const pickedAcc = accessoryList.filter((p) => (acc[p.id] ?? 0) > 0).map((p) => ({ p, qty: acc[p.id] }));

 // const defaultSize = (sizes.find((s) => s.kg === '13') ?? sizes[0]).kg;
  const sizeParam = params.get('size');
  //const accessory = params.get('accessory');
  const [lines, setLines] = useState<Line[]>([
    { id: nextId++,size: sizes.some((s) => s.kg === sizeParam) ? (sizeParam as string) : '', kind: params.get('type') === 'fresh' ? 'fresh' : params.get('type') === 'refill' ? 'refill' : '', qty: 1, brand: '' },
  ]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('delivery');
  const [location, setLocation] = useState('');
  const [payment, setPayment] = useState('M-Pesa on delivery');
  //const [note, setNote] = useState(accessory ? `Also interested in: ${accessory}` : '');
  const [errors, setErrors] = useState<Errors>({});
  const [lineError, setLineError] = useState<{ id: number; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const saved0= (()=>{try{const v= JSON.parse(window.sessionStorage.getItem('cg-receipt') ?? 'null'); return  v && Date.now() - v.at < 180000 ? v : null; } catch { return null; } })();
  const [waUrl, setWaUrl] = useState<string>(saved0?.waUrl ?? '');
  const [receipt, setReceipt] = useState<Receipt | null>(saved0?. receipt ?? null);
  useEffect(() => { try { if (receipt) window.sessionStorage.setItem('cg-receipt', JSON.stringify({ receipt, waUrl, at: Date.now() })); else window.sessionStorage.removeItem('cg-receipt'); } catch { /* ignore */ } }, [receipt, waUrl]);
  const doneLines = lines.filter(complete);
  const total = doneLines.reduce((sum, l) => sum + priceOf(l) * l.qty, 0) + pickedAcc.reduce((t, a) => t + a.p.price * a.qty, 0);
  const itemCount = doneLines.reduce((n, l) => n + l.qty, 0) + pickedAcc.reduce((n, a) => n + a.qty, 0);
  const addItem = () => {
  const id = nextId++;
  setLines((ls) => [...ls, { id, size: '', kind: '', qty: 1, brand: '' }]);
  window.setTimeout(() => document.getElementById(`line-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
};
  const update = (id: number, patch: Partial<Line>) => {setLineError(null); setLines((ls) => ls.map((l) => (l.id === id ? {...l,...patch}:l)));};
  const clampQty = (n: number) => Math.min(20, Math.max(1, n));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const next: Errors = {};
    if (!name.trim()) next.name = 'Enter your name so the rider knows who to ask for.';
    if (!validPhone(phone)) next.phone = 'Enter a Kenyan mobile number, for example 0712 345 678.';
    if (mode === 'delivery' && !location.trim()) next.location = 'Add your estate, road and a nearby landmark.';
    const bad = lines.find((l) => !complete(l));
    setLineError(bad ? { id: bad.id, text: !bad.size ? 'Choose a size for this item.' : !bad.brand ? 'Choose a brand for this item.' : 'Choose refill or new cylinder for this item.' } : null);
    setErrors(next);
    if (bad) {
     const target = !bad.size ? document.querySelector<HTMLElement>(`input[name="size-${bad.id}"]`) : !bad.brand ? document.getElementById(`brand-${bad.id}`) : document.querySelector<HTMLElement>(`input[name="kind-${bad.id}"]`);
     target?.focus();
     target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
     return;
}
const first = Object.keys(next)[0];
if (first) { document.getElementById(first)?.focus(); return; }

    //const wa = window.open('', '_blank');
    const summary = (ref?: string) => [
      `New County Gas Order${ref ? `(${ref})` : ''}`,`Name: ${name.trim()}`, `Phone: ${normalisePhone(phone)}`,
      ...doneLines.map((l) => `• ${label(l)} - ${kes(priceOf(l) * l.qty)}`),
      ...pickedAcc.map((a) => `• ${a.qty} x ${a.p.name} - ${kes(a.p.price * a.qty)}`),
      `Total: ${kes(total)}`, mode === 'delivery' ? `Delivery to: ${location.trim()}` : 'Pickup', `Payment: ${payment}`,
].join('\n');
  const openWhatsApp = (ref?: string, r?: Receipt) => {
    const url = waLink(business.whatsapp, summary(ref));
    setWaUrl(url);
    try { if (r) window.sessionStorage.setItem('cg-receipt', JSON.stringify({ receipt: r, waUrl: url, at: Date.now() })); } catch { /* ignore */ }
    window.setTimeout(() => window.location.assign(url), r ? 700 : 1400);
};
    setSending(true); setSendError('');
    
    try {
      const saved = await api<{ ref: string }>('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(), phone: normalisePhone(phone),  mode, location: location.trim(), payment,
          items: [
            ...doneLines.map((l) => ({ size: l.size, kind: l.kind, qty: l.qty, brand: l.brand, unitPrice: priceOf(l) })),
            ...pickedAcc.map((a) => ({ size: '', kind: 'accessory', name: a.p.name, qty: a.qty, brand: '', unitPrice: a.p.price })),
          ],
        }),
      });
      try {
        window.sessionStorage.setItem(
          'county-gas-track-phone',
           normalisePhone(phone)
         );
      } catch {
      //sendWhatsApp(saved.ref);
      }
      const r: Receipt = { 
        ref:saved.ref,
        mode:mode as Receipt['mode'],
        lines:[
          ...doneLines.map((l) => ({ label: label(l), amount: priceOf(l) * l.qty })),
          ...pickedAcc.map((a) => ({ label: `${a.qty} x ${a.p.name}`, amount: a.p.price * a.qty })),
        ],
        total,
        deliveryFee: 0,
        
       };
      setReceipt(r);
      openWhatsApp(saved.ref, r);
      //setReceipt({ });
      window.scrollTo(0, 0);
    } catch (err) {
      const x = err as Error & { status?: number };
      const rejected = x.status === 400 || x.status === 429;
      if (!rejected) openWhatsApp();
      setSendError(x.status === 400 || x.status === 429 ? x.message : 'We couldn’t send your order just now. Please try again, or call us to place it.');
    } finally {
      setSending(false);
    }
  };

  const startAnother = () => {
    setReceipt(null);
    
    setLines([{ id: nextId++, size: '', kind: '', qty: 1, brand: '' }]);
  };

  if (receipt) {
    return (
      <>
        <PageHead eyebrow="ORDER" title={<>Order <em>sent.</em></>} lead="Your order is with our team. We’ll contact you to confirm the price and delivery time." />
        <section className="page-body">
          <div className="panel done">
            <div className="done-mark" aria-hidden="true">✓</div>
            <h2 className="panel-title">Thank you, your order is in</h2>
            <p className="panel-note">Your order reference</p>
            <div className="ref-box">{receipt.ref}</div>
            <p className="panel-note">Keep it to track your order.</p>
            <dl className="kv">
              {receipt.lines.map((l, i) => (<div key={i}><dt>{l.label}</dt><dd>{kes(l.amount)}</dd></div>))}
              <div><dt>Total</dt><dd><strong>{kes(receipt.total)}</strong></dd></div>
              <div><dt>{receipt.mode === 'delivery' ? 'Delivery' : 'Pickup'}</dt><dd>{receipt.mode === 'delivery' ? 'Fee confirmed by our team' : 'Collect from your branch'}</dd></div>
            </dl>
            <div className="actions">
              <Link className="button button-dark" to={`/track?ref=${receipt.ref}`}>Track this order</Link>
              <a className="button button-soft" href={`tel:${business.phone}`}>Call us</a>
              <button type="button" className="button button-soft" onClick={startAnother}>Place another order</button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHead eyebrow="ORDER" title={<>Order your <em>gas.</em></>} lead="Tell us what you need. Our team will contact you to confirm the price and delivery time." />

      <section className="page-body">
        <form className="order-grid" onSubmit={submit} noValidate>
          <div>
            <fieldset className="form-block">
              <legend><span className="step-no">1</span>What do you need?</legend>
              {lines.map((l, i) => (
                <div className="line-card" key={l.id} id={`line-${l.id}`}>
                  <div className="line-head">
                    <strong>Item {i + 1}</strong>
                    {lines.length > 1 && <button type="button" className="linkish" onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}>Remove</button>}
                  </div>
                  <Choices compact name={`size-${l.id}`} label="Size" value={l.size} onChange={(v) => update(l.id, { size: v })}
  options={sizes.map((s) => ({ value: s.kg, title: `${s.kg} kg` }))} />
<Field id={`brand-${l.id}`} label="Brand">
  <select id={`brand-${l.id}`} value={l.brand} onChange={(e) => update(l.id, { brand: e.target.value })}>
    <option value="">Choose a brand</option>
    {brandList.map((b) => (<option key={b} value={b}>{b}</option>))}
  </select>
</Field>
{l.size && l.brand ? (
  <Choices name={`kind-${l.id}`} label="Type" value={l.kind} onChange={(v) => update(l.id, { kind: v as Kind })}
    options={[
      { value: 'refill', title: 'Refill', text: kes(priceOf({ ...l, kind: 'refill' })) },
      { value: 'fresh', title: 'New cylinder', text: kes(priceOf({ ...l, kind: 'fresh' })) },
    ]} />
) : (
  <p className="field-hint">Choose a size and brand to see the refill and new-cylinder prices.</p>
)}
<Field id={`qty-${l.id}`} label="Quantity">
  <Stepper id={`qty-${l.id}`} value={l.qty} onChange={(n) => update(l.id, { qty: clampQty(n) })} />
</Field>
{lineError?.id === l.id && <p className="field-error" role="alert">{lineError.text}</p>}
                </div>
              ))}
              {lines.length < 5 && (
                <button type="button" className="button button-soft" onClick={addItem}>
                  Add another item
                </button>
              )}
              {accessoryList.length > 0 && (
                <div className="acc-block">
                  <h3 className="acc-title">Accessories <span>(optional)</span></h3>
                  {accessoryList.map((p) => (
                    <div className="acc-row" key={p.id}>
                      <span><strong>{p.name}</strong><small>{kes(p.price)}</small></span>
                      <div className="stepper">
                        <button type="button" aria-label={`Remove one ${p.name}`} disabled={(acc[p.id] ?? 0) <= 0} onClick={() => setAccQty(p.id, (acc[p.id] ?? 0) - 1)}>−</button>
                        <span className="acc-qty" aria-live="polite">{acc[p.id] ?? 0}</span>
                        <button type="button" aria-label={`Add one ${p.name}`} onClick={() => setAccQty(p.id, (acc[p.id] ?? 0) + 1)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </fieldset>

            <fieldset className="form-block">
              <legend><span className="step-no">2</span>Your details</legend>
              <div className="row2">
                <Field id="name" label="Full name" error={errors.name}>
                  <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby="name-note" />
                </Field>
                <Field id="phone" label="Phone number" error={errors.phone}>
                  <input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={!!errors.phone} aria-describedby="phone-note" />
                </Field>
              </div>
            </fieldset>

            <fieldset className="form-block">
              <legend><span className="step-no">3</span>Delivery and payment</legend>
              <Choices name="mode" label="How do you want it?" value={mode} onChange={setMode}
                options={[
                  { value: 'delivery', title: 'Delivery', text: 'A rider brings it to your door' },
                  { value: 'pickup', title: 'Pickup', text: 'Collect from the branch' },
                ]} />
              {mode === 'delivery' && (
                <Field id="location" label="Delivery location" error={errors.location} hint="Estate, road and a nearby landmark.">
                  <input id="location" autoComplete="street-address" value={location} onChange={(e) => setLocation(e.target.value)} aria-invalid={!!errors.location} aria-describedby="location-note" />
                </Field>
              )}
              <Choices name="payment" label="Payment" value={payment} onChange={setPayment}
                options={[{ value: 'M-Pesa on delivery', title: 'M-Pesa' }, { value: 'Cash on delivery', title: 'Cash' }]} />
              
            </fieldset>
          </div>

          <aside id="order-summary" className="panel order-summary" aria-label="Order summary">
            <h2 className="panel-title">Summary</h2>
            <dl className="kv">
              {doneLines.map((l) => (
                <div key={l.id}><dt>{label(l)}</dt><dd>{kes(priceOf(l) * l.qty)}</dd></div>
              ))}
              {pickedAcc.map((a) => (<div key={a.p.id}><dt>{a.qty} x {a.p.name}</dt><dd>{kes(a.p.price * a.qty)}</dd></div>))}
              <div><dt>Total</dt><dd><strong>{kes(total)}</strong></dd></div>
              <div><dt>Delivery</dt><dd>{mode === 'pickup' ? 'None' : 'Confirmed by our team'}</dd></div>
            </dl>
            <p className="panel-note">We confirm the final price, brand availability and timing with you.</p>
            <div className="order-buttons">
              <button type="submit" className="button button-dark " disabled={sending}>{sending ? 'Sending your order…' : 'Send order'}</button>
              <a className="button button-dark" href={`tel:${business.phone}`}>Call us</a>
            </div>
           
            {sendError && (
              <div role="alert">
                <p className="field-error">{sendError}</p>
              </div>
              
            )}
            <p className="panel-note">Send order saves and opens Whatsapp so you can send us details. </p>
          </aside>
          {itemCount > 0 && (
          <div className="cart-bar" role="status" aria-live="polite">
          <span className="cart-count" key={itemCount}>{itemCount}</span>
          <span className="cart-text"><strong>{itemCount === 1 ? '1 item' : `${itemCount} items`}</strong><small>{kes(total)}</small></span>
          <a className="button" href="#order-summary">View cart</a>
          </div>)}
        </form>
      </section>
    </>
  );
}
