import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './lib/auth';
import { isConfigured } from './lib/supabase';
import Layout from './components/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Book from './pages/Book';
import NotFound from './pages/NotFound';
import Login from './pages/admin/Login';
import AdminLayout from './pages/admin/AdminLayout';
import Bookings from './pages/admin/Bookings';
import Photos from './pages/admin/Photos';
import Categories from './pages/admin/Categories';
import Services from './pages/admin/Services';
import Settings from './pages/admin/Settings';

export default function App() {
  if (!isConfigured) {
    return (
      <div className="setup-warning">
        <h1>Almost there</h1>
        <p>
          Supabase is not connected yet. Copy <code>.env.example</code> to <code>.env</code>, add your
          Supabase URL and anon key, then restart <code>npm run dev</code>.
        </p>
      </div>
    );
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="about" element={<About />} />
            <Route path="book" element={<Book />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="admin/login" element={<Login />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Bookings />} />
            <Route path="photos" element={<Photos />} />
            <Route path="categories" element={<Categories />} />
            <Route path="services" element={<Services />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
