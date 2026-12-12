import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useServices } from '../../lib/data';
import type { Booking, BookingStatus } from '../../lib/types';

const STATUSES: BookingStatus[] = ['new', 'confirmed', 'completed', 'cancelled'];

export default function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const { data: services } = useServices();

  const load = async () => {
    const { data, error } = await supabase.from('bookings').select('*').order('created_at', { ascending: false });
    if (error) alert(error.message);
    setBookings((data as Booking[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const setStatus = async (id: string, status: BookingStatus) => {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id);
    if (error) return alert(error.message);
    setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this booking?')) return;
    const { error } = await supabase.from('bookings').delete().eq('id', id);
    if (error) return alert(error.message);
    setBookings((bs) => bs.filter((b) => b.id !== id));
  };

  const serviceName = (id: string | null) => services.find((s) => s.id === id)?.name ?? '—';
  const visible = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <div>
      <div className="admin-head">
        <h1>Bookings</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value as BookingStatus | 'all')}>
          <option value="all">All ({bookings.length})</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s} ({bookings.filter((b) => b.status === s).length})
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading…</p>
      ) : visible.length === 0 ? (
        <p className="empty">No bookings yet.</p>
      ) : (
        <div className="booking-list">
          {visible.map((b) => (
            <div key={b.id} className={`booking-card status-${b.status}`}>
              <div className="booking-top">
                <strong>{b.name}</strong>
                <select value={b.status} onChange={(e) => setStatus(b.id, e.target.value as BookingStatus)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="booking-meta">
                <a href={`mailto:${b.email}`}>{b.email}</a>
                {b.phone && <a href={`tel:${b.phone}`}>{b.phone}</a>}
              </div>
              <div className="booking-meta">
                <span>Service: {serviceName(b.service_id)}</span>
                <span>Date: {b.preferred_date ?? '—'}</span>
              </div>
              {b.message && <p className="booking-message">{b.message}</p>}
              <div className="booking-foot">
                <span className="muted">Received {new Date(b.created_at).toLocaleString()}</span>
                <button className="btn-link danger" onClick={() => remove(b.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
