'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { Plus, Search, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Student {
  id: string;
  licenseType: string;
  drivingHours: number;
  requiredHours: number;
  theoryPassed: boolean;
  status: string;
  enrolledAt: string;
  user: { firstName: string; lastName: string; email: string; phone: string | null };
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '', phone: '', licenseType: 'B',
  });

  const load = () => api<Student[]>('/students').then(setStudents).catch(console.error);
  useEffect(() => { load(); }, []);

  const filtered = students.filter((s) =>
    `${s.user.firstName} ${s.user.lastName} ${s.user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api('/students', { method: 'POST', body: JSON.stringify(form) });
    setShowForm(false);
    setForm({ email: '', password: '', firstName: '', lastName: '', phone: '', licenseType: 'B' });
    load();
  };

  const statusColor: Record<string, string> = {
    ACTIVE: 'bg-green-100 text-green-700',
    SUSPENDED: 'bg-red-100 text-red-700',
    GRADUATED: 'bg-blue-100 text-blue-700',
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Gestion des élèves</h1>
          <p className="text-gray-500">{students.length} élève(s) inscrit(s)</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Nouvel élève
        </button>
      </div>

      <div className="relative mb-6">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Rechercher un élève..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-10"
        />
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-4">Ajouter un élève</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
            {(['firstName', 'lastName', 'email', 'password', 'phone'] as const).map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium mb-1 capitalize">{field}</label>
                <input
                  type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="input"
                  required={field !== 'phone'}
                />
              </div>
            ))}
            <div className="col-span-2 flex gap-2">
              <button type="submit" className="btn-primary">Créer</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="card overflow-hidden p-0">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['Élève', 'Permis', 'Heures', 'Code', 'Statut', 'Inscrit le'].map((h) => (
                <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <p className="font-medium">{s.user.firstName} {s.user.lastName}</p>
                  <p className="text-sm text-gray-500">{s.user.email}</p>
                </td>
                <td className="px-6 py-4"><span className="badge bg-gray-100 text-gray-700">{s.licenseType}</span></td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-400" />
                    <span>{s.drivingHours}/{s.requiredHours}h</span>
                    <div className="w-16 h-1.5 bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${Math.min(100, (s.drivingHours / s.requiredHours) * 100)}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`badge ${s.theoryPassed ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {s.theoryPassed ? 'Obtenu' : 'En cours'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`badge ${statusColor[s.status]}`}>{s.status}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {format(new Date(s.enrolledAt), 'dd MMM yyyy', { locale: fr })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
