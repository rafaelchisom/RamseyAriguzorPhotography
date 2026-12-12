import { useEffect, useRef, useState } from 'react';

/** Soft follower cursor; grows and shows a label over [data-cursor] elements. Desktop only. */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  );

  useEffect(() => {
    if (!enabled) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y, raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor]');
      setLabel(target ? target.dataset.cursor || ' ' : '');
      ring.current?.classList.toggle('hover-link', !target && !!(e.target as HTMLElement).closest('a,button'));
    };
    const leave = () => ring.current?.classList.add('hidden');
    const enter = () => ring.current?.classList.remove('hidden');

    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ring} className={`cursor${label ? ' has-label' : ''}`} aria-hidden>
      <span>{label.trim()}</span>
    </div>
  );
}
