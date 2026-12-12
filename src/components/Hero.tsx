import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Photo, SiteSettings } from '../lib/types';

const INTERVAL = 6000;

export default function Hero({ settings, photos }: { settings: SiteSettings; photos: Photo[] }) {
  const featured = photos.filter((p) => p.featured);
  const pool = (featured.length >= 3 ? featured : photos).slice(0, 6).map((p) => p.image_url);
  const slides = settings.hero_image_url ? [settings.hero_image_url, ...pool.filter((u) => u !== settings.hero_image_url)].slice(0, 6) : pool;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), INTERVAL);
    return () => clearInterval(id);
  }, [slides.length]);

  const words = settings.site_name.split(' ');

  return (
    <section className="hero">
      <div className="hero-slides">
        {slides.map((src, i) => (
          <div key={src} className={`hero-slide${i === active ? ' active' : ''}`} style={{ backgroundImage: `url(${src})` }} />
        ))}
      </div>
      <div className="hero-shade" />

      <div className="hero-inner">
        <span className="hero-eyebrow reveal-up" style={{ animationDelay: '0.2s' }}>
          {settings.location ? `Photographer — ${settings.location}` : 'Photographer & Visual Storyteller'}
        </span>
        <h1 className="hero-title">
          {words.map((w, i) => (
            <span key={i} className="line">
              <span className={i % 2 === 1 ? 'italic' : ''} style={{ animationDelay: `${0.3 + i * 0.12}s` }}>{w}</span>
            </span>
          ))}
        </h1>
        <div className="hero-bottom">
          <p className="hero-tagline reveal-up" style={{ animationDelay: '0.8s' }}>{settings.tagline}</p>
          <div className="hero-actions reveal-up" style={{ animationDelay: '0.95s' }}>
            <Link to="/portfolio" className="btn btn-primary">View the work</Link>
            <Link to="/book" className="btn btn-ghost">Book a session</Link>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="hero-progress reveal-up" style={{ animationDelay: '1.1s' }}>
          <span className="hero-count">{String(active + 1).padStart(2, '0')}</span>
          <div className="hero-bars">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} aria-label={`Slide ${i + 1}`} className={i === active ? 'active' : i < active ? 'past' : ''}>
                <span style={{ animationDuration: `${INTERVAL}ms` }} />
              </button>
            ))}
          </div>
          <span className="hero-count muted">{String(slides.length).padStart(2, '0')}</span>
        </div>
      )}

      <div className="scroll-cue" aria-hidden>
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
