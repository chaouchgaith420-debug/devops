import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Plus } from 'lucide-react';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ brand: '', model: '', plateNumber: '', gearbox: 'manual' });
  const load = () => api<any[]>('/vehicles').then(setVehicles);
  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="flex justify-between mb-8">
        <h1 className="text-2xl font-bold">Véhicules</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2"><Plus size={18} /> Ajouter</button>
      </div>
      {showForm && (
        <div className="card mb-6 grid grid-cols-2 gap-4">
          <input className="input" placeholder="Marque" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} />
          <input className="input" placeholder="Modèle" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} />
          <input className="input" placeholder="Immatriculation" value={form.plateNumber} onChange={e => setForm({ ...form, plateNumber: e.target.value })} />
          <button className="btn-primary col-span-2" onClick={async () => { await api('/vehicles', { method: 'POST', body: JSON.stringify(form) }); setShowForm(false); load(); }}>Ajouter</button>
        </div>
      )}
      <div className="grid md:grid-cols-3 gap-4">
        {vehicles.map(v => (
          <div key={v.id} className="card"><h3 className="font-semibold text-lg">{v.brand} {v.model}</h3><p className="text-sm text-gray-500">{v.plateNumber}</p><span className="badge bg-green-100 text-green-700 mt-2">{v.status}</span></div>
        ))}
      </div>
    </div>
  );
}
