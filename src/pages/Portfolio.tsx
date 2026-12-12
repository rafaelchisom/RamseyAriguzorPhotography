import { useSearchParams } from 'react-router-dom';
import { useCategories, usePortfolio } from '../lib/data';
import Gallery from '../components/Gallery';

export default function Portfolio() {
  const { photos, loading } = usePortfolio();
  const { data: categories } = useCategories();
  const [params, setParams] = useSearchParams();
  const slug = params.get('category') ?? 'all';

  const used = categories.filter((c) => photos.some((p) => p.category_id === c.id));
  const current = used.find((c) => c.slug === slug);
  const visible = current ? photos.filter((p) => p.category_id === current.id) : photos;

  const pick = (s: string) => setParams(s === 'all' ? {} : { category: s }, { replace: true });

  return (
    <section className="page-head-wrap container">
      <header className="page-head">
        <span className="eyebrow reveal-up">Portfolio</span>
        <h1 className="page-title">
          <span className="line"><span>Selected</span></span>
          <span className="line"><span className="italic">work</span><sup className="title-count">{visible.length}</sup></span>
        </h1>
      </header>

      {used.length > 0 && (
        <div className="filters reveal-up" style={{ animationDelay: '0.4s' }}>
          <button className={!current ? 'active' : ''} onClick={() => pick('all')}>
            All <sup>{photos.length}</sup>
          </button>
          {used.map((c) => (
            <button key={c.id} className={current?.id === c.id ? 'active' : ''} onClick={() => pick(c.slug)}>
              {c.name} <sup>{photos.filter((p) => p.category_id === c.id).length}</sup>
            </button>
          ))}
        </div>
      )}

      {loading ? <div className="loader" /> : <Gallery key={slug} photos={visible} />}
    </section>
  );
}
