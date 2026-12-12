import { useState, type ChangeEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { deleteImage, uploadImage, useCategories, usePhotos } from '../../lib/data';
import type { Photo } from '../../lib/types';

export default function Photos() {
  const { data: photos, setData: setPhotos, loading, reload } = usePhotos();
  const { data: categories } = useCategories();
  const [uploading, setUploading] = useState<string>('');
  const [uploadCategory, setUploadCategory] = useState<string>('');
  const [filter, setFilter] = useState<string>('all');

  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!files.length) return;
    try {
      for (let i = 0; i < files.length; i++) {
        setUploading(`Uploading ${i + 1} of ${files.length}…`);
        const { url, path } = await uploadImage(files[i]);
        const { error } = await supabase.from('photos').insert({
          image_url: url,
          storage_path: path,
          title: files[i].name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
          category_id: uploadCategory || null,
        });
        if (error) throw error;
      }
      await reload();
    } catch (err) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setUploading('');
    }
  };

  const update = async (id: string, patch: Partial<Photo>) => {
    setPhotos((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    const { error } = await supabase.from('photos').update(patch).eq('id', id);
    if (error) alert(error.message);
  };

  const remove = async (photo: Photo) => {
    if (!confirm('Delete this photo permanently?')) return;
    const { error } = await supabase.from('photos').delete().eq('id', photo.id);
    if (error) return alert(error.message);
    await deleteImage(photo.storage_path);
    setPhotos((ps) => ps.filter((p) => p.id !== photo.id));
  };

  const visible =
    filter === 'all' ? photos
    : filter === 'none' ? photos.filter((p) => !p.category_id)
    : photos.filter((p) => p.category_id === filter);

  return (
    <div>
      <div className="admin-head">
        <h1>Photos</h1>
        <div className="upload-box">
          <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)}>
            <option value="">Upload to: no category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>Upload to: {c.name}</option>)}
          </select>
          <label className="btn btn-dark">
            {uploading || '+ Upload photos'}
            <input type="file" accept="image/*" multiple hidden onChange={onUpload} disabled={!!uploading} />
          </label>
        </div>
      </div>

      <p className="muted">
        Tip: ★ Featured photos appear on the home page. Lower "Order" numbers show first. Changes save automatically.
      </p>

      <div className="filters admin-filters">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All ({photos.length})</button>
        {categories.map((c) => (
          <button key={c.id} className={filter === c.id ? 'active' : ''} onClick={() => setFilter(c.id)}>
            {c.name}
          </button>
        ))}
        <button className={filter === 'none' ? 'active' : ''} onClick={() => setFilter('none')}>Uncategorized</button>
      </div>

      {loading ? (
        <p>Loading…</p>
      ) : visible.length === 0 ? (
        <p className="empty">No photos yet. Upload some above.</p>
      ) : (
        <div className="admin-photo-grid">
          {visible.map((p) => (
            <div key={p.id} className="admin-photo">
              <div className="admin-photo-img">
                <img src={p.image_url} alt={p.title ?? ''} loading="lazy" />
                <button
                  className={p.featured ? 'star on' : 'star'}
                  title={p.featured ? 'Featured on home page' : 'Feature on home page'}
                  onClick={() => update(p.id, { featured: !p.featured })}
                >
                  ★
                </button>
              </div>
              <input
                placeholder="Title"
                defaultValue={p.title ?? ''}
                onBlur={(e) => e.target.value !== (p.title ?? '') && update(p.id, { title: e.target.value || null })}
              />
              <textarea
                placeholder="Description (optional)"
                rows={2}
                defaultValue={p.description ?? ''}
                onBlur={(e) =>
                  e.target.value !== (p.description ?? '') && update(p.id, { description: e.target.value || null })
                }
              />
              <div className="admin-photo-row">
                <select value={p.category_id ?? ''} onChange={(e) => update(p.id, { category_id: e.target.value || null })}>
                  <option value="">No category</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input
                  type="number"
                  title="Order"
                  className="order-input"
                  defaultValue={p.sort_order}
                  onBlur={(e) => Number(e.target.value) !== p.sort_order && update(p.id, { sort_order: Number(e.target.value) })}
                />
              </div>
              <button className="btn-link danger" onClick={() => remove(p)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
