import { useState } from 'react';
import { useCategories, usePhotos } from '../lib/data';
import Gallery from '../components/Gallery';

export default function Portfolio() {
  const { data: photos, loading } = usePhotos();
  const { data: categories } = useCategories();
  const [filter, setFilter] = useState<string>('all');

  const usedCategories = categories.filter((c) => photos.some((p) => p.category_id === c.id));
  const visible = filter === 'all' ? photos : photos.filter((p) => p.category_id === filter);

  return (
    <section className="section page-top">
      <h1 className="page-title">Portfolio</h1>
      {usedCategories.length > 0 && (
        <div className="filters">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
          {usedCategories.map((c) => (
            <button key={c.id} className={filter === c.id ? 'active' : ''} onClick={() => setFilter(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      )}
      {loading ? <p className="empty">Loading…</p> : <Gallery photos={visible} />}
    </section>
  );
}
