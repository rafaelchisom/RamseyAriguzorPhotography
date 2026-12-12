import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="book-done container">
      <span className="eyebrow reveal-up">Error 404</span>
      <h1 className="page-title">
        <span className="line"><span>Out of</span></span>
        <span className="line"><span className="italic" style={{ animationDelay: '0.12s' }}>frame.</span></span>
      </h1>
      <Link to="/" className="btn btn-primary reveal-up" style={{ animationDelay: '0.4s' }}>Back home</Link>
    </section>
  );
}
