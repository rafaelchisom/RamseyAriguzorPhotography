import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { uploadImage, useSettings } from '../../lib/data';
import type { SiteSettings } from '../../lib/types';

type TextKey = Exclude<keyof SiteSettings, 'id'>;

export default function Settings() {
  const { data, loading } = useSettings();
  const [form, setForm] = useState<SiteSettings>(data);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploading, setUploading] = useState<string>('');

  useEffect(() => setForm(data), [data]);

  const set = (key: TextKey, value: string | null) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const onImage = async (key: 'hero_image_url' | 'about_image_url', e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(key);
    try {
      const { url } = await uploadImage(file, 'site');
      set(key, url);
    } catch (err) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setUploading('');
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { id: _id, ...rest } = form;
    const { error } = await supabase
      .from('site_settings')
      .update({ ...rest, updated_at: new Date().toISOString() })
      .eq('id', 1);
    setSaving(false);
    if (error) return alert(error.message);
    setSaved(true);
  };

  if (loading) return <p>Loading…</p>;

  const text = (key: TextKey, label: string, type = 'text') => (
    <label>
      {label}
      <input type={type} value={(form[key] as string) ?? ''} onChange={(e) => set(key, e.target.value || null)} />
    </label>
  );

  const image = (key: 'hero_image_url' | 'about_image_url', label: string) => (
    <div className="image-field">
      <span>{label}</span>
      {form[key] ? <img src={form[key]!} alt="" /> : <div className="image-placeholder">No image</div>}
      <div className="image-actions">
        <label className="btn btn-outline">
          {uploading === key ? 'Uploading…' : 'Choose image'}
          <input type="file" accept="image/*" hidden onChange={(e) => onImage(key, e)} />
        </label>
        {form[key] && <button type="button" className="btn-link danger" onClick={() => set(key, null)}>Remove</button>}
      </div>
    </div>
  );

  return (
    <form className="form narrow-admin" onSubmit={onSubmit}>
      <div className="admin-head">
        <h1>Site Info</h1>
        <button className="btn btn-dark" disabled={saving}>{saving ? 'Saving…' : saved ? 'Saved ✓' : 'Save changes'}</button>
      </div>

      <h2 className="admin-section">Home page</h2>
      {text('site_name', 'Site / business name')}
      {text('tagline', 'Tagline')}
      {image('hero_image_url', 'Big home page image (leave empty to use the first photo)')}

      <h2 className="admin-section">About page</h2>
      {text('about_title', 'Heading')}
      <label>
        About text (leave a blank line between paragraphs)
        <textarea rows={8} value={form.about_text} onChange={(e) => set('about_text', e.target.value)} />
      </label>
      {image('about_image_url', 'Profile photo')}

      <h2 className="admin-section">Contact</h2>
      <div className="form-row">
        {text('email', 'Email', 'email')}
        {text('phone', 'Phone', 'tel')}
      </div>
      {text('location', 'Location (e.g. Lagos, Nigeria)')}

      <h2 className="admin-section">Social links (full URLs)</h2>
      {text('instagram', 'Instagram', 'url')}
      {text('facebook', 'Facebook', 'url')}
      {text('tiktok', 'TikTok', 'url')}

      <button className="btn btn-dark" disabled={saving}>{saving ? 'Saving…' : saved ? 'Saved ✓' : 'Save changes'}</button>
    </form>
  );
}
