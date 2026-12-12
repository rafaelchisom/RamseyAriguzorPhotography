import { Link, useOutletContext } from 'react-router-dom';
import type { SiteSettings } from '../lib/types';

export default function About() {
  const settings = useOutletContext<SiteSettings>();

  return (
    <section className="section page-top">
      <div className="about">
        {settings.about_image_url && (
          <img className="about-image" src={settings.about_image_url} alt={settings.site_name} />
        )}
        <div className="about-text">
          <h1 className="page-title">{settings.about_title}</h1>
          {settings.about_text.split(/\n\s*\n/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="about-contact">
            {settings.email && <p><span className="muted">Email</span> <a href={`mailto:${settings.email}`}>{settings.email}</a></p>}
            {settings.phone && <p><span className="muted">Phone</span> <a href={`tel:${settings.phone}`}>{settings.phone}</a></p>}
            {settings.location && <p><span className="muted">Based in</span> {settings.location}</p>}
          </div>
          <Link to="/book" className="btn btn-dark">Book a Session</Link>
        </div>
      </div>
    </section>
  );
}
