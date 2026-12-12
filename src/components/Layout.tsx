import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { useSettings } from '../lib/data';
import type { SiteSettings } from '../lib/types';

const YEAR = new Date().getFullYear();

export default function Layout() {
  const { data: settings } = useSettings();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="site">
      <header className="site-header">
        <Link to="/" className="brand" onClick={close}>
          {settings.site_name}
        </Link>
        <button className="menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/portfolio" onClick={close}>Portfolio</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/book" className="nav-cta" onClick={close}>Book a Session</NavLink>
        </nav>
      </header>

      <main>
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
      <div className="footer-inner">
        <div>
          <div className="brand">{settings.site_name}</div>
          {settings.location && <p className="muted">{settings.location}</p>}
        </div>
        <div className="footer-contact">
          {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
          {settings.phone && <a href={`tel:${settings.phone}`}>{settings.phone}</a>}
        </div>
        {socials.length > 0 && (
          <div className="footer-social">
            {socials.map((s) => (
              <a key={s.label} href={s.url!} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        )}
      </div>
      <p className="copyright">© {YEAR} {settings.site_name}. All rights reserved.</p>
    </footer>
  );
}
