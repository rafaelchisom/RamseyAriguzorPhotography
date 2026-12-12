import { Link, useOutletContext } from 'react-router-dom';
import { usePhotos, useServices } from '../lib/data';
import type { SiteSettings } from '../lib/types';
import Gallery from '../components/Gallery';

export default function Home() {
  const settings = useOutletContext<SiteSettings>();
  const { data: photos, loading } = usePhotos();
  const { data: services } = useServices();
  const featured = photos.filter((p) => p.featured);
  const showcase = (featured.length ? featured : photos).slice(0, 9);
  const heroImage = settings.hero_image_url ?? photos[0]?.image_url;

  return (
    <>
      <section className="hero" style={heroImage ? { backgroundImage: `url(${heroImage})` } : undefined}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>{settings.site_name}</h1>
          <p>{settings.tagline}</p>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn btn-light">View Portfolio</Link>
            <Link to="/book" className="btn btn-outline-light">Book a Session</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Featured Work</h2>
          <Link to="/portfolio" className="link-arrow">See all →</Link>
        </div>
        {loading ? <p className="empty">Loading…</p> : <Gallery photos={showcase} />}
      </section>

      {services.length > 0 && (
        <section className="section section-alt">
          <div className="section-head">
            <h2>Services</h2>
          </div>
          <div className="services-grid">
            {services.map((s) => (
              <div key={s.id} className="service-card">
                <h3>{s.name}</h3>
                {s.price && <div className="price">{s.price}</div>}
                {s.duration && <div className="muted">{s.duration}</div>}
                {s.description && <p>{s.description}</p>}
                <Link to={`/book?service=${s.id}`} className="btn btn-dark">Book this</Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="cta">
        <h2>Let's create something beautiful together</h2>
        <Link to="/book" className="btn btn-dark">Get in Touch</Link>
      </section>
    </>
  );
}
