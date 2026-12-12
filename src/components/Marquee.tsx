export default function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const list = items.length ? items : ['Portraits', 'Weddings', 'Events', 'Stories'];
  const row = (
    <div className="marquee-group">
      {list.map((t, i) => (
        <span key={i} className={i % 2 ? 'outline' : ''}>
          {t}
          <em>✦</em>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee${reverse ? ' reverse' : ''}`} aria-hidden>
      <div className="marquee-track">
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}
