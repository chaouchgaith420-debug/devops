import { useEffect, useState } from 'react';
import { Building2, Plus, PauseCircle, PlayCircle, MapPin, Users } from 'lucide-react';
import { api } from '../lib/api';

interface School {
  id: string;
  name: string;
  city?: string;
  address?: string;
  phone?: string;
  email?: string;
  governorate?: string;
  status: 'ACTIVE' | 'SUSPENDED';
  adminCount: number;
  studentCount: number;
  instructorCount: number;
}

interface Stats {
  totalSchools: number;
  activeSchools: number;
  suspendedSchools: number;
  totalAdmins: number;
  totalInstructors: number;
  totalStudents: number;
}

const emptyForm = {
  name: '', city: '', governorate: '', address: '', phone: '', email: '',
  adminFirstName: '', adminLastName: '', adminEmail: '', adminPassword: '', adminPhone: '',
};

export default function Schools() {
  const [schools, setSchools] = useState<School[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const [s, st] = await Promise.all([
      api<School[]>('/schools'),
      api<Stats>('/schools/stats'),
    ]);
    setSchools(s);
    setStats(st);
  };

  useEffect(() => { load().catch(console.error); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api('/schools', { method: 'POST', body: JSON.stringify(form) });
      setForm(emptyForm);
      setShowForm(false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (school: School) => {
    const path = school.status === 'ACTIVE' ? 'suspend' : 'activate';
    await api(`/schools/${school.id}/${path}`, { method: 'PATCH' });
    await load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Auto-écoles</h1>
          <p className="text-gray-500">Gérez les auto-écoles inscrites sur Permi+</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Nouvelle auto-école
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            ['Auto-écoles', stats.totalSchools],
            ['Actives', stats.activeSchools],
            ['Suspendues', stats.suspendedSchools],
            ['Admins', stats.totalAdmins],
            ['Moniteurs', stats.totalInstructors],
            ['Élèves', stats.totalStudents],
          ].map(([label, value]) => (
            <div key={String(label)} className="bg-white rounded-xl border p-4">
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-2xl font-bold mt-1">{value}</p>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <form onSubmit={submit} className="bg-white rounded-xl border p-6 space-y-4">
          <h2 className="font-semibold text-lg">Ajouter une auto-école</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" placeholder="Nom de l'auto-école" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <input className="input" placeholder="Ville (ex: Tunis, Sfax, Sousse)" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
            <input className="input" placeholder="Gouvernorat" value={form.governorate} onChange={e => setForm({ ...form, governorate: e.target.value })} />
            <input className="input" placeholder="Téléphone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <input className="input" placeholder="Adresse" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            <input className="input" type="email" placeholder="Email auto-école" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <h3 className="font-medium pt-2">Compte admin de l'auto-école</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" placeholder="Prénom admin" value={form.adminFirstName} onChange={e => setForm({ ...form, adminFirstName: e.target.value })} required />
            <input className="input" placeholder="Nom admin" value={form.adminLastName} onChange={e => setForm({ ...form, adminLastName: e.target.value })} required />
            <input className="input" type="email" placeholder="Email admin" value={form.adminEmail} onChange={e => setForm({ ...form, adminEmail: e.target.value })} required />
            <input className="input" type="password" placeholder="Mot de passe admin" value={form.adminPassword} onChange={e => setForm({ ...form, adminPassword: e.target.value })} required minLength={6} />
            <input className="input" placeholder="Téléphone admin" value={form.adminPhone} onChange={e => setForm({ ...form, adminPhone: e.target.value })} />
          </div>
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary">{loading ? 'Création...' : 'Créer'}</button>
            <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
          </div>
        </form>
      )}

      <div className="grid gap-4">
        {schools.map(school => (
          <div key={school.id} className="bg-white rounded-xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-700 flex items-center justify-center">
                <Building2 size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg">{school.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${school.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {school.status === 'ACTIVE' ? 'Active' : 'Suspendue'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin size={14} /> {[school.city, school.governorate].filter(Boolean).join(' · ') || 'Tunisie'}
                </p>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <Users size={12} /> {school.adminCount} admin · {school.instructorCount} moniteurs · {school.studentCount} élèves
                </p>
              </div>
            </div>
            <button
              onClick={() => toggleStatus(school)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${
                school.status === 'ACTIVE'
                  ? 'bg-amber-50 text-amber-700 hover:bg-amber-100'
                  : 'bg-green-50 text-green-700 hover:bg-green-100'
              }`}
            >
              {school.status === 'ACTIVE' ? <><PauseCircle size={16} /> Suspendre</> : <><PlayCircle size={16} /> Activer</>}
            </button>
          </div>
        ))}
        {schools.length === 0 && (
          <div className="text-center text-gray-500 py-12">Aucune auto-école pour le moment.</div>
        )}
      </div>
    </div>
  );
}
