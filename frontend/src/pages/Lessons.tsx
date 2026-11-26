import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const TYPE_LABELS: Record<string, string> = { CONDUITE: 'Conduite', CODE: 'Code', PARKING: 'Parking' };
const TYPE_STYLES: Record<string, string> = {
  CONDUITE: 'bg-green-100 text-green-700',
  CODE: 'bg-purple-100 text-purple-700',
  PARKING: 'bg-orange-100 text-orange-700',
};

export default function Lessons() {
  const [lessons, setLessons] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [instructors, setInstructors] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ studentId: '', instructorId: '', vehicleId: '', date: '', startTime: '09:00', hours: 1, type: 'CONDUITE' });

  const load = () => api<any[]>('/lessons').then(setLessons);
  useEffect(() => {
    load();
    api<any[]>('/students').then(setStudents);
    api<any[]>('/instructors').then(setInstructors);
    api<any[]>('/vehicles').then(setVehicles);
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(`${form.date}T${form.startTime}`);
    const end = new Date(start.getTime() + form.hours * 3600000);
    await api('/lessons', { method: 'POST', body: JSON.stringify({
      studentId: form.studentId, instructorId: form.instructorId, vehicleId: form.vehicleId || undefined,
      startTime: start.toISOString().slice(0, 19), endTime: end.toISOString().slice(0, 19), hours: form.hours, type: form.type,
    })});
    setShowForm(false);
    load();
  };

  return (
    <div>
      <div className="flex justify-between mb-8">
        <h1 className="text-2xl font-bold">Planning des leçons</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2"><Plus size={18} /> Planifier</button>
      </div>
      {showForm && (
        <div className="card mb-6 grid grid-cols-2 gap-4">
          <select className="input" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}><option value="">Élève</option>{students.map(s => <option key={s.id} value={s.id}>{s.user?.firstName} {s.user?.lastName}</option>)}</select>
          <select className="input" value={form.instructorId} onChange={e => setForm({ ...form, instructorId: e.target.value })}><option value="">Moniteur</option>{instructors.map(i => <option key={i.id} value={i.id}>{i.user?.firstName} {i.user?.lastName}</option>)}</select>
          <select className="input" value={form.vehicleId} onChange={e => setForm({ ...form, vehicleId: e.target.value })}><option value="">Véhicule</option>{vehicles.map(v => <option key={v.id} value={v.id}>{v.brand} {v.model}</option>)}</select>
          <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="CONDUITE">Conduite</option><option value="CODE">Code</option><option value="PARKING">Parking</option></select>
          <input type="date" className="input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          <input type="time" className="input" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} />
          <div className="col-span-2 flex gap-2"><button onClick={handleCreate} className="btn-primary">Planifier</button><button onClick={() => setShowForm(false)} className="btn-secondary">Annuler</button></div>
        </div>
      )}
      <div className="space-y-3">
        {lessons.map(l => (
          <div key={l.id} className="card flex justify-between items-center">
            <div><p className="font-medium">{l.student?.user?.firstName} {l.student?.user?.lastName}</p><p className="text-sm text-gray-500">{l.instructor?.user?.firstName} {l.instructor?.user?.lastName}</p></div>
            <div className="flex items-center gap-4">
              <span>{format(new Date(l.startTime), 'dd MMM HH:mm', { locale: fr })}</span>
              <span className={`badge ${TYPE_STYLES[l.type] || 'bg-gray-100 text-gray-700'}`}>{TYPE_LABELS[l.type] || l.type}</span>
              <span className="badge bg-blue-100 text-blue-700">{l.status}</span>
              {l.status === 'SCHEDULED' && <button className="btn-primary text-sm" onClick={() => api(`/lessons/${l.id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'COMPLETED' }) }).then(load)}>Terminer</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
