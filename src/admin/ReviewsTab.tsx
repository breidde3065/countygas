import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

type Review = { id: string; name: string; area: string; rating: number; text: string; status: 'pending' | 'approved' | 'hidden'; createdAt: string };

export function ReviewsTab({ onLogout }: { onLogout: () => void }) {
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [error, setError] = useState('');
  const fail = useCallback((e: Error & { status?: number }) => { if (e.status === 401) onLogout(); else setError(e.message); }, [onLogout]);
  const load = useCallback(() => { api<Review[]>('/api/admin/reviews').then(setReviews).catch(fail); }, [fail]);
  useEffect(load, [load]);

  const setStatus = (id: string, status: Review['status']) =>
    api(`/api/admin/reviews/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) }).then(load).catch(fail);
  const remove = (id: string) => { if (window.confirm('Delete this review for good?')) api(`/api/admin/reviews/${id}`, { method: 'DELETE' }).then(load).catch(fail); };

  const pending = reviews?.filter((r) => r.status === 'pending').length ?? 0;
  return (
    <>
      <h2 className="panel-title">{pending ? `${pending} waiting for approval` : 'Reviews'}</h2>
      {error && <p className="field-error" role="alert">{error}</p>}
      {reviews?.length === 0 && <p className="panel-note">No reviews yet.</p>}
      <div className="review-admin">
        {reviews?.map((r) => (
          <div key={r.id} className={`panel review-admin-row s-${r.status}`}>
            <p><strong>{r.name}</strong>{r.area && ` · ${r.area}`} · {'\u2605'.repeat(r.rating)} · <em>{r.status}</em> · {new Date(r.createdAt).toLocaleDateString('en-KE')}</p>
            <p>{r.text}</p>
            <div className="actions">
              {r.status !== 'approved' && <button type="button" className="button button-dark" onClick={() => setStatus(r.id, 'approved')}>Approve</button>}
              {r.status === 'approved' && <button type="button" className="button button-soft" onClick={() => setStatus(r.id, 'hidden')}>Hide</button>}
              <button type="button" className="button button-soft" onClick={() => remove(r.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
