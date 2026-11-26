import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Plus } from 'lucide-react';

export default function Students() {
  const [students, setStudents] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '', phone: '' });

  const load = () => api<any[]>('/students').then(setStudents);
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api('/students', { method: 'POST', body: JSON.stringify(form) });
    setShowForm(false);
    load();
  };

  return (
    <div>
      <div className="flex justify-between mb-8">
        <h1 className="text-2xl font-bold">Gestion des élèves</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2"><Plus size={18} /> Nouvel élève</button>
      </div>
      {showForm && (
        <div className="card mb-6">
          <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
            {(['firstName', 'lastName', 'email', 'password', 'phone'] as const).map(f => (
              <div key={f}><label className="text-sm font-medium">{f}</label><input className="input" value={(form as any)[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} required={f !== 'phone'} /></div>
            ))}
            <div className="col-span-2 flex gap-2"><button className="btn-primary">Créer</button><button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Annuler</button></div>
          </form>
        </div>
      )}
      <div className="card overflow-hidden p-0">
        <table className="w-full">
          <thead className="bg-gray-50"><tr>{['Élève', 'Permis', 'Heures', 'Statut'].map(h => <th key={h} className="text-left px-6 py-3 text-xs text-gray-500 uppercase">{h}</th>)}</tr></thead>
          <tbody className="divide-y">
            {students.map(s => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4"><p className="font-medium">{s.user?.firstName} {s.user?.lastName}</p><p className="text-sm text-gray-500">{s.user?.email}</p></td>
                <td className="px-6 py-4"><span className="badge bg-gray-100">{s.licenseType}</span></td>
                <td className="px-6 py-4">{s.drivingHours}/{s.requiredHours}h</td>
                <td className="px-6 py-4"><span className="badge bg-green-100 text-green-700">{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
