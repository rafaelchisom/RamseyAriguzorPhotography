import { Link } from 'react-router-dom';

export default function RotatingBadge({ to, text }: { to: string; text: string }) {
  const label = `${text} • ${text} • `;
  return (
    <Link to={to} className="badge" data-cursor="Book">
      <svg viewBox="0 0 200 200" aria-hidden>
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="488">{label.toUpperCase()}</textPath>
        </text>
      </svg>
      <span className="badge-arrow">↗</span>
      <span className="sr-only">{text}</span>
    </Link>
  );
}
