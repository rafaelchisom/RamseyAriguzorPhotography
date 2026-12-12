import { useOutletContext } from 'react-router-dom';
import type { SiteSettings } from '../lib/types';
import { usePortfolio } from '../lib/data';
import RotatingBadge from '../components/RotatingBadge';
import Img from '../components/Img';

export default function About() {
  const settings = useOutletContext<SiteSettings>();
  const { photos } = usePortfolio();
  const image = settings.about_image_url ?? (photos[1] ?? photos[0])?.image_url;
  const paragraphs = (settings.about_text || '').split(/\n\s*\n/).filter((p) => p.trim());
  const [lead, ...rest] = paragraphs;
  const strip = photos.slice(0, 4);

  return (
    <>
      <section className="about container">
        <header className="page-head">
          <span className="eyebrow reveal-up">About</span>
          <h1 className="page-title">
            {settings.about_title.split(' ').map((w, i) => (
              <span key={i} className="line">
                <span className={i % 2 ? 'italic' : ''} style={{ animationDelay: `${0.1 + i * 0.1}s` }}>{w}</span>
              </span>
            ))}
          </h1>
        </header>

        <div className={`about-grid${image ? '' : ' no-image'}`}>
          {image && (
            <div className="about-image" data-reveal>
              <div className="parallax-wrap" data-parallax="0.08">
                <Img src={image} alt={settings.site_name} />
              </div>
            </div>
          )}
          <div className="about-body">
            {lead && <p className="about-lead" data-reveal>{lead}</p>}
            {rest.map((p, i) => (
              <p key={i} data-reveal>{p}</p>
            ))}

            <dl className="about-facts" data-reveal>
              {settings.location && (<><dt>Based in</dt><dd>{settings.location}</dd></>)}
              {settings.email && (<><dt>Email</dt><dd><a href={`mailto:${settings.email}`}>{settings.email}</a></dd></>)}
              {settings.phone && (<><dt>Phone</dt><dd><a href={`tel:${settings.phone}`}>{settings.phone}</a></dd></>)}
              {settings.instagram && (<><dt>Instagram</dt><dd><a href={settings.instagram} target="_blank" rel="noreferrer">Follow ↗</a></dd></>)}
            </dl>

            <div data-reveal>
              <RotatingBadge to="/book" text="Work with me" />
            </div>
          </div>
        </div>
      </section>

      {strip.length > 0 && (
        <section className="about-strip">
          {strip.map((p, i) => (
            <div key={p.id} className="strip-item" data-reveal style={{ transitionDelay: `${i * 0.1}s` }}>
              <Img src={p.image_url} alt={p.title ?? ''} />
            </div>
          ))}
        </section>
      )}
    </>
  );
}
