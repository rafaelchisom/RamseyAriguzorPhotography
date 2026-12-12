import { useState } from 'react';
import type { Photo } from '../lib/types';
import Lightbox from './Lightbox';

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);

  if (photos.length === 0) {
    return <p className="empty">No photos here yet.</p>;
  }

  return (
    <>
      <div className="masonry">
        {photos.map((p, i) => (
          <button key={p.id} className="masonry-item" onClick={() => setActive(i)}>
            <img src={p.image_url} alt={p.title ?? 'Photo'} loading="lazy" />
            {p.title && <span className="masonry-caption">{p.title}</span>}
          </button>
        ))}
      </div>
      {active !== null && (
        <Lightbox photos={photos} index={active} onChange={setActive} onClose={() => setActive(null)} />
      )}
    </>
  );
}
