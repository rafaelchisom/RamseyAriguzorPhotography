import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useSettings } from '../lib/data';
import type { SiteSettings } from '../lib/types';
import { useScrollEffects } from '../hooks/useScrollEffects';
import Cursor from './Cursor';
import Preloader from './Preloader';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/book', label: 'Book' },
];

export default function Layout() {
  const { data: settings, loading } = useSettings();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useScrollEffects();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    if (!loading) document.title = settings.site_name;
  }, [loading, settings.site_name]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 300 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <div className="site">
      <Preloader name={settings.site_name} ready={!loading} />
      <Cursor />
      <div className="grain" aria-hidden />

      <header
        className={['site-header', scrolled && 'scrolled', hidden && !menuOpen && 'hidden', menuOpen && 'menu-open']
          .filter(Boolean)
          .join(' ')}
      >
        <Link to="/" className="logo" onClick={close}>
          {settings.site_name}
        </Link>
        <nav className="nav-desktop">
          {LINKS.map((l, i) => (
            <NavLink key={l.to} to={l.to} end={l.end}>
              <sup>0{i + 1}</sup>
              <span className="roll"><span>{l.label}</span></span>
            </NavLink>
          ))}
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          <span className="menu-btn-text">{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-btn-lines"><i /><i /></span>
        </button>
      </header>

      <div className={`menu-overlay${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <nav>
          {LINKS.map((l, i) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={close} style={{ transitionDelay: `${0.15 + i * 0.07}s` }}>
              <sup>0{i + 1}</sup>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="menu-foot">
          {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
          {settings.instagram && <a href={settings.instagram} target="_blank" rel="noreferrer">Instagram</a>}
        </div>
      </div>

      <main key={pathname} className="page">
        <Outlet context={settings} />
      </main>

      <Footer settings={settings} />
    </div>
  );
}

function Footer({ settings }: { settings: SiteSettings }) {
  const socials = [
    { label: 'Instagram', url: settings.instagram },
    { label: 'Facebook', url: settings.facebook },
    { label: 'TikTok', url: settings.tiktok },
  ].filter((s) => s.url);

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-col" data-reveal>
          <span className="eyebrow">Get in touch</span>
          {settings.email && <a className="footer-big-link" href={`mailto:${settings.email}`}>{settings.email}</a>}
          {settings.phone && <a href={`tel:${settings.phone}`}>{settings.phone}</a>}
          {settings.location && <span className="muted">{settings.location}</span>}
          {!settings.email && !settings.phone && (
            <Link className="footer-big-link" to="/book">Book a session →</Link>
          )}
        </div>
        <div className="footer-col" data-reveal>
          <span className="eyebrow">Explore</span>
          {LINKS.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
        </div>
        {socials.length > 0 && (
          <div className="footer-col" data-reveal>
            <span className="eyebrow">Follow</span>
            {socials.map((s) => (
              <a key={s.label} href={s.url!} target="_blank" rel="noreferrer">{s.label} ↗</a>
            ))}
          </div>
        )}
      </div>
      <div className="footer-name" data-reveal aria-hidden>
        {settings.site_name}
      </div>
      <div className="footer-bottom">
        <span>© {YEAR} {settings.site_name}</span>
        <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}

const YEAR = new Date().getFullYear();
