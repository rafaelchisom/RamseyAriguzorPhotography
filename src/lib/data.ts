import { useCallback, useEffect, useState } from 'react';
import { supabase, PHOTO_BUCKET } from './supabase';
import { DEMO_PHOTOS } from './demo';
import type { Category, Photo, Service, SiteSettings } from './types';

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  site_name: 'Photography',
  tagline: 'Capturing moments that last forever',
  hero_image_url: null,
  about_title: 'About Me',
  about_text: '',
  about_image_url: null,
  email: null,
  phone: null,
  location: null,
  instagram: null,
  facebook: null,
  tiktok: null,
};

/** Generic loader hook: runs `fn`, exposes data/loading/error and a reload function. */
function useQuery<T>(fn: () => Promise<T>, initial: T) {
  const [data, setData] = useState<T>(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      setData(await fn());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, setData, loading, error, reload };
}

export async function fetchSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
  if (error) throw error;
  return (data as SiteSettings) ?? DEFAULT_SETTINGS;
}

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase.from('categories').select('*').order('sort_order');
  if (error) throw error;
  return data as Category[];
}

export async function fetchPhotos(): Promise<Photo[]> {
  const { data, error } = await supabase
    .from('photos')
    .select('*')
    .order('sort_order')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as Photo[];
}

export async function fetchServices(): Promise<Service[]> {
  const { data, error } = await supabase.from('services').select('*').order('sort_order');
  if (error) throw error;
  return data as Service[];
}

export const useSettings = () => useQuery(fetchSettings, DEFAULT_SETTINGS);
export const useCategories = () => useQuery(fetchCategories, [] as Category[]);
export const usePhotos = () => useQuery(fetchPhotos, [] as Photo[]);
export const useServices = () => useQuery(fetchServices, [] as Service[]);

/** Upload an image file to Supabase Storage and return its public URL + path. */
export async function uploadImage(file: File, folder = 'gallery') {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage
    .from(PHOTO_BUCKET)
    .upload(path, file, { cacheControl: '31536000', upsert: false, contentType: file.type });
  if (error) throw error;
  const { data } = supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path);
  return { url: data.publicUrl, path };
}

export async function deleteImage(path: string | null) {
  if (!path) return;
  await supabase.storage.from(PHOTO_BUCKET).remove([path]);
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Photos for the public site — falls back to sample images while the gallery is empty. */
export function usePortfolio() {
  const q = usePhotos();
  const isDemo = !q.loading && q.data.length === 0;
  return { ...q, photos: isDemo ? DEMO_PHOTOS : q.data, isDemo };
}
