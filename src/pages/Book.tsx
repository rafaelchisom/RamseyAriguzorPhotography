import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useServices } from '../lib/data';
import { supabase } from '../lib/supabase';

export default function Book() {
  const { data: services } = useServices();
  const [params] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus('sending');
    const { error } = await supabase.from('bookings').insert({
      name: String(form.get('name')).trim(),
      email: String(form.get('email')).trim(),
      phone: String(form.get('phone') || '').trim() || null,
      service_id: form.get('service_id') || null,
      preferred_date: form.get('preferred_date') || null,
      message: String(form.get('message') || '').trim() || null,
    });
    if (error) {
      setErrorMsg(error.message);
      setStatus('error');
    } else {
      setStatus('sent');
    }
  };

  if (status === 'sent') {
    return (
      <section className="section page-top narrow center">
        <h1 className="page-title">Thank you!</h1>
        <p>Your booking request has been received. I'll get back to you shortly to confirm the details.</p>
      </section>
    );
  }

  return (
    <section className="section page-top narrow">
      <h1 className="page-title">Book a Session</h1>
      <p className="muted">Tell me a little about what you have in mind and I'll get back to you within 48 hours.</p>
      <form className="form" onSubmit={onSubmit}>
        <div className="form-row">
          <label>Name *<input name="name" required /></label>
          <label>Email *<input name="email" type="email" required /></label>
        </div>
        <div className="form-row">
          <label>Phone<input name="phone" type="tel" /></label>
          <label>Preferred date<input name="preferred_date" type="date" /></label>
        </div>
        {services.length > 0 && (
          <label>
            Service
            <select name="service_id" defaultValue={params.get('service') ?? ''} key={services.length}>
              <option value="">Not sure yet</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}{s.price ? ` — ${s.price}` : ''}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>Message<textarea name="message" rows={5} placeholder="Location, number of people, ideas…" /></label>
        {status === 'error' && <p className="error">Something went wrong: {errorMsg}</p>}
        <button className="btn btn-dark" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Request'}
        </button>
      </form>
    </section>
  );
}
