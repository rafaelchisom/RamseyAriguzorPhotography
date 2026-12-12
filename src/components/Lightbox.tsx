import { useEffect } from 'react';
import type { Photo } from '../lib/types';

interface Props {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export default function Lightbox({ photos, index, onClose, onChange }: Props) {
  const photo = photos[index];
  const prev = () => onChange((index - 1 + photos.length) % photos.length);
  const next = () => onChange((index + 1) % photos.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  });

  if (!photo) return null;

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lb-close" onClick={onClose} aria-label="Close">×</button>
      {photos.length > 1 && (
        <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">‹</button>
      )}
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={photo.image_url} alt={photo.title ?? ''} />
        {(photo.title || photo.description) && (
          <figcaption>
            {photo.title && <strong>{photo.title}</strong>}
            {photo.description && <span>{photo.description}</span>}
          </figcaption>
        )}
      </figure>
      {photos.length > 1 && (
        <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">›</button>
      )}
    </div>
  );
}
