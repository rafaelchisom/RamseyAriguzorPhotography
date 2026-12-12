import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Photo } from '../lib/types';

interface Props {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export default function Lightbox({ photos, index, onClose, onChange }: Props) {
  const photo = photos[index];
  const touchX = useRef<number | null>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const prev = () => onChange((index - 1 + photos.length) % photos.length);
  const next = () => onChange((index + 1) % photos.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Keep active thumbnail in view + preload neighbours
  useEffect(() => {
    thumbs.current?.children[index]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    [index - 1, index + 1].forEach((i) => {
      const p = photos[(i + photos.length) % photos.length];
      if (p) new Image().src = p.image_url;
    });
  }, [index, photos]);

  if (!photo) return null;

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <div className="lb-top">
        <span className="lb-count">
          {String(index + 1).padStart(2, '0')} <i>/</i> {String(photos.length).padStart(2, '0')}
        </span>
        <button className="lb-close" onClick={onClose} aria-label="Close">Close ✕</button>
      </div>

      <div className="lb-stage" onClick={onClose}>
        <img key={photo.id} src={photo.image_url} alt={photo.title ?? ''} onClick={(e) => e.stopPropagation()} />
        {photos.length > 1 && (
          <>
            <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">←</button>
            <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">→</button>
          </>
        )}
      </div>

      <div className="lb-bottom">
        <div className="lb-caption" key={photo.id}>
          {photo.title && <strong>{photo.title}</strong>}
          {photo.description && <span>{photo.description}</span>}
        </div>
        {photos.length > 1 && (
          <div className="lb-thumbs" ref={thumbs}>
            {photos.map((p, i) => (
              <button key={p.id} className={i === index ? 'active' : ''} onClick={() => onChange(i)}>
                <img src={p.image_url} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.querySelector('.site') ?? document.body,
  );
}
