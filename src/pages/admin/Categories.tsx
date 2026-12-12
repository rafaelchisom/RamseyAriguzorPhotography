import { useState, type FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { slugify, useCategories } from '../../lib/data';
import type { Category } from '../../lib/types';

export default function Categories() {
  const { data: categories, setData, reload } = useCategories();
  const [name, setName] = useState('');

  const add = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const { error } = await supabase.from('categories').insert({
      name: name.trim(),
      slug: `${slugify(name)}-${Date.now().toString(36)}`,
      sort_order: categories.length + 1,
    });
    if (error) return alert(error.message);
    setName('');
    reload();
  };

  const update = async (id: string, patch: Partial<Category>) => {
    setData((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    const { error } = await supabase.from('categories').update(patch).eq('id', id);
    if (error) alert(error.message);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this category? Photos in it will become uncategorized (not deleted).')) return;
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) return alert(error.message);
    setData((cs) => cs.filter((c) => c.id !== id));
  };

  return (
    <div className="narrow-admin">
      <div className="admin-head"><h1>Categories</h1></div>
      <p className="muted">Categories are the filters on the Portfolio page (e.g. Weddings, Portraits).</p>
      <form className="inline-form" onSubmit={add}>
        <input placeholder="New category name" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn btn-dark">Add</button>
      </form>
      <table className="admin-table">
        <thead><tr><th>Name</th><th>Order</th><th /></tr></thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id}>
              <td>
                <input defaultValue={c.name} onBlur={(e) => e.target.value !== c.name && update(c.id, { name: e.target.value })} />
              </td>
              <td>
                <input type="number" className="order-input" defaultValue={c.sort_order}
                  onBlur={(e) => Number(e.target.value) !== c.sort_order && update(c.id, { sort_order: Number(e.target.value) })} />
              </td>
              <td><button className="btn-link danger" onClick={() => remove(c.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
