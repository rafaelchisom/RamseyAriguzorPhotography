import { useState, type FormEvent } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import { useServices } from '../lib/data';
import { supabase } from '../lib/supabase';
import type { SiteSettings } from '../lib/types';

export default function Book() {
  const settings = useOutletContext<SiteSettings>();
  const { data: services } = useServices();
  const [params] = useSearchParams();
  const [service, setService] = useState<string>(params.get('service') ?? '');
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
      service_id: service || null,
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
      <section className="book-done container">
        <span className="eyebrow reveal-up">Request received</span>
        <h1 className="page-title">
          <span className="line"><span>Thank</span></span>
          <span className="line"><span className="italic" style={{ animationDelay: '0.12s' }}>you.</span></span>
        </h1>
        <p className="reveal-up" style={{ animationDelay: '0.4s' }}>
          I'll be in touch shortly to talk through the details and confirm your date.
        </p>
        <Link to="/portfolio" className="btn btn-primary reveal-up" style={{ animationDelay: '0.55s' }}>
          Keep exploring
        </Link>
      </section>
    );
  }

  return (
    <section className="book container">
      <aside className="book-side">
        <span className="eyebrow reveal-up">Booking</span>
        <h1 className="page-title">
          <span className="line"><span>Let's tell</span></span>
          <span className="line"><span className="italic" style={{ animationDelay: '0.12s' }}>your story</span></span>
        </h1>
        <p className="book-intro reveal-up" style={{ animationDelay: '0.4s' }}>
          Share a few details about what you have in mind — I usually reply within 48 hours.
        </p>
        <div className="book-contact reveal-up" style={{ animationDelay: '0.5s' }}>
          {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
          {settings.phone && <a href={`tel:${settings.phone}`}>{settings.phone}</a>}
          {settings.location && <span className="muted">{settings.location}</span>}
        </div>
      </aside>

      <form className="book-form" onSubmit={onSubmit} data-reveal>
        {services.length > 0 && (
          <fieldset className="service-pick">
            <legend>What are you interested in?</legend>
            <div className="chips">
              {services.map((s) => (
                <button type="button" key={s.id} className={service === s.id ? 'active' : ''} onClick={() => setService(service === s.id ? '' : s.id)}>
                  {s.name}
                  {s.price && <small>{s.price}</small>}
                </button>
              ))}
              <button type="button" className={service === '' ? 'active' : ''} onClick={() => setService('')}>
                Not sure yet
              </button>
            </div>
          </fieldset>
        )}

        <div className="field-row">
          <Field name="name" label="Your name" required />
          <Field name="email" label="Email address" type="email" required />
        </div>
        <div className="field-row">
          <Field name="phone" label="Phone (optional)" type="tel" />
          <Field name="preferred_date" label="Preferred date" type="date" />
        </div>
        <label className="field">
          <textarea name="message" rows={4} placeholder=" " />
          <span>Tell me about your idea — location, people, mood…</span>
        </label>

        {status === 'error' && <p className="form-error">Something went wrong: {errorMsg}</p>}

        <button className="btn btn-primary btn-lg" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send request →'}
        </button>
      </form>
    </section>
  );
}

function Field({ name, label, type = 'text', required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className={`field${type === 'date' ? ' field-date' : ''}`}>
      <input name={name} type={type} required={required} placeholder=" " />
      <span>{label}{required && ' *'}</span>
    </label>
  );
}
