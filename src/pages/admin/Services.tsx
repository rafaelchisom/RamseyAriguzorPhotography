import { supabase } from '../../lib/supabase';
import { useServices } from '../../lib/data';
import type { Service } from '../../lib/types';

export default function Services() {
  const { data: services, setData, reload } = useServices();

  const add = async () => {
    const { error } = await supabase.from('services').insert({ name: 'New Package', sort_order: services.length + 1 });
    if (error) return alert(error.message);
    reload();
  };

  const update = async (id: string, patch: Partial<Service>) => {
    setData((ss) => ss.map((s) => (s.id === id ? { ...s, ...patch } : s)));
    const { error } = await supabase.from('services').update(patch).eq('id', id);
    if (error) alert(error.message);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) return alert(error.message);
    setData((ss) => ss.filter((s) => s.id !== id));
  };

  const field = (s: Service, key: 'name' | 'price' | 'duration', placeholder: string) => (
    <label>
      {placeholder}
      <input
        defaultValue={s[key] ?? ''}
        onBlur={(e) => e.target.value !== (s[key] ?? '') && update(s.id, { [key]: e.target.value || null })}
      />
    </label>
  );

  return (
    <div className="narrow-admin">
      <div className="admin-head">
        <h1>Services & Packages</h1>
        <button className="btn btn-dark" onClick={add}>+ Add service</button>
      </div>
      <p className="muted">These show on the home page and in the booking form. Changes save automatically when you click away.</p>
      {services.length === 0 && <p className="empty">No services yet.</p>}
      {services.map((s) => (
        <div key={s.id} className="form service-edit">
          <div className="form-row">
            {field(s, 'name', 'Name')}
            {field(s, 'price', 'Price (e.g. $250)')}
          </div>
          <div className="form-row">
            {field(s, 'duration', 'Duration (e.g. 1 hour, 20 edited photos)')}
            <label>
              Order
              <input type="number" defaultValue={s.sort_order}
                onBlur={(e) => Number(e.target.value) !== s.sort_order && update(s.id, { sort_order: Number(e.target.value) })} />
            </label>
          </div>
          <label>
            Description
            <textarea rows={3} defaultValue={s.description ?? ''}
              onBlur={(e) => e.target.value !== (s.description ?? '') && update(s.id, { description: e.target.value || null })} />
          </label>
          <button className="btn-link danger" onClick={() => remove(s.id)}>Delete service</button>
        </div>
      ))}
    </div>
  );
}
