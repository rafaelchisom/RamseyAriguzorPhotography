import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section page-top narrow center">
      <h1 className="page-title">Page not found</h1>
      <Link to="/" className="btn btn-dark">Back home</Link>
    </section>
  );
}
