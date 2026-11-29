import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { api } from '../api';
import { usePageTitle } from '../lib';
import { PageHead } from '../ui';

type Review = { id: string; name: string; area: string; rating: number; text: string; createdAt: string };
const stars = (n: number) => '\u2605'.repeat(n) + '\u2606'.repeat(5 - n);
const month = (iso: string) => new Date(iso).toLocaleDateString('en-KE', { month: 'long', year: 'numeric' });

export default function Reviews() {
  usePageTitle('Customer reviews');
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [form, setForm] = useState({ name: '', area: '', rating: 0, text: '', website: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { api<Review[]>('/api/reviews').then(setReviews).catch(() => setReviews([])); }, []);
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));
  const average = reviews?.length ? (reviews.reduce((t, r) => t + r.rating, 0) / reviews.length).toFixed(1) : null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!form.rating) { setError('Choose a star rating.'); return; }
    setSending(true); setError('');
    try {
      await api('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      setSent(true);
    } catch (err) {
      setError((err as Error).message);
    } finally { setSending(false); }
  };

  return (
    <>
      <PageHead eyebrow="CUSTOMER REVIEWS" title={<>Kind words, <em>delivered.</em></>} lead="What it is like to get your gas from County Gas, in our customers’ own words." />
      <section className="page-body">
        {average && <p className="review-summary"><strong>{average}</strong> <span className="review-stars">{stars(Math.round(Number(average)))}</span> from {reviews!.length} {reviews!.length === 1 ? 'review' : 'reviews'}</p>}

        {reviews && reviews.length > 0 ? (
          <div className="review-grid">
            {reviews.map((r) => (
              <figure key={r.id} className="review-card">
                <span className="review-mark" aria-hidden="true">&ldquo;</span>
                <p className="review-stars" aria-label={`${r.rating} out of 5 stars`}>{stars(r.rating)}</p>
                <blockquote className="review-text">{r.text}</blockquote>
                <figcaption className="review-who"><strong>{r.name}</strong><span>{[r.area, month(r.createdAt)].filter(Boolean).join(' · ')}</span></figcaption>
              </figure>
            ))}
          </div>
        ) : reviews && <p className="page-lead">No reviews yet. Be the first to share how we did.</p>}

        <div className="panel review-form block-gap">
          <h2 className="panel-title">Share your experience</h2>
          {sent ? (
            <p className="panel-note" role="status">Thank you. Your review has been received and will appear here once our team has approved it.</p>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="row2">
                <div className="field"><label htmlFor="rv-name">Your name</label><input id="rv-name" autoComplete="name" maxLength={60} value={form.name} onChange={(e) => set({ name: e.target.value })} /></div>
                <div className="field"><label htmlFor="rv-area">Area (optional)</label><input id="rv-area" maxLength={60} value={form.area} onChange={(e) => set({ area: e.target.value })} /></div>
              </div>
              <fieldset className="rating-input">
                <legend>Your rating</legend>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" aria-label={`${n} star${n > 1 ? 's' : ''}`} aria-pressed={form.rating === n} className={n <= form.rating ? 'on' : ''} onClick={() => set({ rating: n })}>{'\u2605'}</button>
                ))}
              </fieldset>
              <div className="field"><label htmlFor="rv-text">Your review</label><textarea id="rv-text" rows={4} maxLength={600} value={form.text} onChange={(e) => set({ text: e.target.value })} /></div>
              <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={form.website} onChange={(e) => set({ website: e.target.value })} />
              {error && <p className="field-error" role="alert">{error}</p>}
              <button type="submit" className="button button-dark" disabled={sending}>{sending ? 'Sending…' : 'Send review'}</button>
              <p className="panel-note">Reviews are checked by our team before they are published.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
