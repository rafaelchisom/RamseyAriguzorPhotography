import { useRef, useState, type MouseEvent } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { useCategories, usePortfolio, useServices } from '../lib/data';
import type { Category, Photo, SiteSettings } from '../lib/types';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Lightbox from '../components/Lightbox';
import RotatingBadge from '../components/RotatingBadge';
import Img from '../components/Img';

export default function Home() {
  const settings = useOutletContext<SiteSettings>();
  const { photos, loading } = usePortfolio();
  const { data: categories } = useCategories();
  const { data: services } = useServices();
  const [active, setActive] = useState<number | null>(null);

  const featured = photos.filter((p) => p.featured);
  const selected = (featured.length >= 4 ? featured : photos).slice(0, 7);
  const intro = settings.about_text?.split(/\n\s*\n/)[0]?.trim() || settings.tagline;

  return (
    <>
      {loading ? <section className="hero hero-loading" /> : <Hero settings={settings} photos={photos} />}

      {/* Intro statement */}
      <section className="intro container">
        <span className="eyebrow" data-reveal>(01) — Introduction</span>
        <p className="intro-text" data-reveal>{intro}</p>
        <Link to="/about" className="link-underline" data-reveal>More about me</Link>
      </section>

      <Marquee items={categories.map((c) => c.name)} />

      {/* Selected works */}
      <section className="works container">
        <div className="section-head">
          <span className="eyebrow" data-reveal>(02) — Selected Works</span>
          <h2 className="display" data-reveal>
            Moments, <em>framed</em>
          </h2>
        </div>
        <div className={`works-grid count-${Math.min(selected.length, 3)}`}>
          {selected.map((p, i) => (
            <figure
              key={p.id}
              className={`work work-${(i % 7) + 1}`}
              data-reveal
              data-cursor="View"
              onClick={() => setActive(i)}
            >
              <div className="work-img">
                <div className="parallax-wrap" data-parallax="0.06">
                  <Img src={p.image_url} alt={p.title ?? ''} />
                </div>
              </div>
              <figcaption>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {p.title}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="works-more" data-reveal>
          <Link to="/portfolio" className="btn btn-primary">See the full portfolio</Link>
        </div>
      </section>

      {categories.length > 0 && <CategoryList categories={categories} photos={photos} />}

      {services.length > 0 && (
        <section className="services container">
          <div className="section-head">
            <span className="eyebrow" data-reveal>(04) — Services</span>
            <h2 className="display" data-reveal>
              Ways to <em>work together</em>
            </h2>
          </div>
          <div className="service-list">
            {services.map((s, i) => (
              <Link key={s.id} to={`/book?service=${s.id}`} className="service-row" data-reveal>
                <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="service-main">
                  <h3>{s.name}</h3>
                  {s.description && <p>{s.description}</p>}
                </div>
                <div className="service-side">
                  {s.price && <span className="service-price">{s.price}</span>}
                  {s.duration && <span className="muted">{s.duration}</span>}
                </div>
                <span className="service-arrow">↗</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="cta">
        {photos.length > 0 && (
          <div className="cta-bg">
            <div className="parallax-wrap" data-parallax="0.15">
              <Img src={photos[Math.min(2, photos.length - 1)].image_url} alt="" />
            </div>
          </div>
        )}
        <div className="cta-inner container">
          <span className="eyebrow" data-reveal>Available for bookings</span>
          <h2 className="cta-title" data-reveal>
            Let's create
            <br />
            something <em>timeless.</em>
          </h2>
          <div data-reveal>
            <RotatingBadge to="/book" text="Book a session" />
          </div>
        </div>
      </section>

      {active !== null && (
        <Lightbox photos={selected} index={active} onChange={setActive} onClose={() => setActive(null)} />
      )}
    </>
  );
}

function CategoryList({ categories, photos }: { categories: Category[]; photos: Photo[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const float = useRef<HTMLDivElement>(null);

  const items = categories.map((c, i) => {
    const inCat = photos.filter((p) => p.category_id === c.id);
    return {
      ...c,
      count: inCat.length,
      cover: inCat[0]?.image_url ?? photos[(i * 3 + 1) % Math.max(photos.length, 1)]?.image_url,
    };
  });

  const onMove = (e: MouseEvent) => {
    if (float.current) float.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  };

  return (
    <section className="categories container" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <div className="section-head">
        <span className="eyebrow" data-reveal>(03) — Collections</span>
      </div>
      <ul className="cat-list">
        {items.map((c, i) => (
          <li key={c.id} data-reveal onMouseEnter={() => setHover(i)}>
            <Link to={`/portfolio?category=${c.slug}`} className={hover !== null && hover !== i ? 'dim' : ''}>
              <span className="cat-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="cat-name">{c.name}</span>
              {c.cover && <img className="cat-thumb" src={c.cover} alt="" loading="lazy" />}
              <span className="cat-count">{c.count > 0 ? `${c.count} photo${c.count === 1 ? '' : 's'}` : 'View'} ↗</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="cat-float" ref={float} aria-hidden>
        {items.map((c, i) => c.cover && <img key={c.id} src={c.cover} alt="" className={hover === i ? 'on' : ''} />)}
      </div>
    </section>
  );
}
