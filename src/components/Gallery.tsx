import { useState } from 'react';
import type { Photo } from '../lib/types';
import Lightbox from './Lightbox';
import Img from './Img';

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);

  if (photos.length === 0) return <p className="empty">No photos here yet.</p>;

  return (
    <>
      <div className="masonry">
        {photos.map((p, i) => (
          <button
            key={p.id}
            className="masonry-item"
            data-reveal
            data-cursor="View"
            style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
            onClick={() => setActive(i)}
          >
            <div className="masonry-img">
              <Img src={p.image_url} alt={p.title ?? 'Photo'} />
            </div>
            <div className="masonry-meta">
              <span className="masonry-num">{String(i + 1).padStart(2, '0')}</span>
              {p.title && <span className="masonry-title">{p.title}</span>}
            </div>
          </button>
        ))}
      </div>
      {active !== null && (
        <Lightbox photos={photos} index={active} onChange={setActive} onClose={() => setActive(null)} />
      )}
    </>
  );
}
