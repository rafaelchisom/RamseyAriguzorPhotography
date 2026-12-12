import { useEffect, useState } from 'react';

/** Intro screen shown once per visit. Adds `html.is-loaded` when finished (drives hero animations). */
export default function Preloader({ name, ready }: { name: string; ready: boolean }) {
  const [skip] = useState(() => sessionStorage.getItem('intro-seen') === '1');
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(skip);

  useEffect(() => {
    if (skip) {
      document.documentElement.classList.add('is-loaded');
      return;
    }
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(100, n + 1 + Math.floor(Math.random() * 7));
      setCount(n);
      if (n >= 100) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [skip]);

  useEffect(() => {
    if (done || leaving || count < 100 || !ready) return;
    setLeaving(true);
    document.documentElement.classList.add('is-loaded');
    sessionStorage.setItem('intro-seen', '1');
    const t = setTimeout(() => setDone(true), 1100);
    return () => clearTimeout(t);
  }, [count, ready, done, leaving]);

  if (done) return null;
  return (
    <div className={`preloader${leaving ? ' leave' : ''}`}>
      <div className="pl-name">
        {name.split(' ').map((w, i) => (
          <span key={i} className="pl-word" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
            {w}
          </span>
        ))}
      </div>
      <div className="pl-bar"><span style={{ transform: `scaleX(${count / 100})` }} /></div>
      <div className="pl-count">{String(count).padStart(3, '0')}</div>
    </div>
  );
}
