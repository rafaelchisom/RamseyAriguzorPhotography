import { Navigate, NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../lib/auth';

export default function AdminLayout() {
  const { session, isAdmin, loading, signOut } = useAuth();

  if (loading) return <div className="admin-loading">Loading…</div>;
  if (!session || !isAdmin) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <div className="admin-brand">Admin</div>
        <nav>
          <NavLink to="/admin" end>Bookings</NavLink>
          <NavLink to="/admin/photos">Photos</NavLink>
          <NavLink to="/admin/categories">Categories</NavLink>
          <NavLink to="/admin/services">Services</NavLink>
          <NavLink to="/admin/settings">Site Info</NavLink>
        </nav>
        <div className="admin-sidebar-foot">
          <Link to="/" target="_blank">View site ↗</Link>
          <button onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <section className="admin-main">
        <Outlet />
      </section>
    </div>
  );
}
