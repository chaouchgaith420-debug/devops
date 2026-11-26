'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { Plus } from 'lucide-react';

interface Vehicle {
  id: string;
  brand: string;
  model: string;
  plateNumber: string;
  year: number | null;
  gearbox: string;
  status: string;
}

const statusColors: Record<string, string> = {
  AVAILABLE: 'bg-green-100 text-green-700',
  MAINTENANCE: 'bg-yellow-100 text-yellow-700',
  OUT_OF_SERVICE: 'bg-red-100 text-red-700',
};

const statusLabels: Record<string, string> = {
  AVAILABLE: 'Disponible',
  MAINTENANCE: 'En maintenance',
  OUT_OF_SERVICE: 'Hors service',
};

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ brand: '', model: '', plateNumber: '', year: 2024, gearbox: 'manual' });

  const load = () => api<Vehicle[]>('/vehicles').then(setVehicles).catch(console.error);
  useEffect(() => { load(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api('/vehicles', { method: 'POST', body: JSON.stringify(form) });
    setShowForm(false);
    setForm({ brand: '', model: '', plateNumber: '', year: 2024, gearbox: 'manual' });
    load();
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Gestion des véhicules</h1>
          <p className="text-gray-500">{vehicles.length} véhicule(s)</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Ajouter un véhicule
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-4">Nouveau véhicule</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Marque</label>
              <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Modèle</label>
              <input value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Immatriculation</label>
              <input value={form.plateNumber} onChange={(e) => setForm({ ...form, plateNumber: e.target.value })} className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Boîte</label>
              <select value={form.gearbox} onChange={(e) => setForm({ ...form, gearbox: e.target.value })} className="input">
                <option value="manual">Manuelle</option>
                <option value="automatic">Automatique</option>
              </select>
            </div>
            <div className="col-span-2 flex gap-2">
              <button type="submit" className="btn-primary">Ajouter</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vehicles.map((v) => (
          <div key={v.id} className="card">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg">{v.brand} {v.model}</h3>
                <p className="text-sm text-gray-500">{v.plateNumber}</p>
              </div>
              <span className={`badge ${statusColors[v.status]}`}>{statusLabels[v.status]}</span>
            </div>
            <div className="flex gap-4 text-sm text-gray-500">
              {v.year && <span>Année {v.year}</span>}
              <span>{v.gearbox === 'automatic' ? 'Automatique' : 'Manuelle'}</span>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
