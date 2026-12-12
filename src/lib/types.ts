export interface SiteSettings {
  id: number;
  site_name: string;
  tagline: string;
  hero_image_url: string | null;
  about_title: string;
  about_text: string;
  about_image_url: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
}

export interface Photo {
  id: string;
  title: string | null;
  description: string | null;
  image_url: string;
  storage_path: string | null;
  category_id: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  price: string | null;
  duration: string | null;
  description: string | null;
  sort_order: number;
}

export type BookingStatus = 'new' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service_id: string | null;
  preferred_date: string | null;
  message: string | null;
  status: BookingStatus;
  created_at: string;
}
