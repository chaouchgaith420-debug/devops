'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { Plus } from 'lucide-react';
import { format, startOfWeek, endOfWeek } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Lesson {
  id: string;
  startTime: string;
  endTime: string;
  type: string;
  status: string;
  hours: number;
  student: { user: { firstName: string; lastName: string } };
  instructor: { user: { firstName: string; lastName: string } };
  vehicle: { brand: string; model: string; plateNumber: string } | null;
}

interface Student { id: string; user: { firstName: string; lastName: string } }
interface Instructor { id: string; user: { firstName: string; lastName: string } }
interface Vehicle { id: string; brand: string; model: string; plateNumber: string }

const statusColors: Record<string, string> = {
  SCHEDULED: 'bg-blue-100 text-blue-700',
  COMPLETED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
  NO_SHOW: 'bg-orange-100 text-orange-700',
};

export default function LessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    studentId: '', instructorId: '', vehicleId: '', date: '', startTime: '09:00', hours: 1, type: 'PRACTICE',
  });

  const load = () => {
    const start = startOfWeek(new Date(), { weekStartsOn: 1 }).toISOString();
    const end = endOfWeek(new Date(), { weekStartsOn: 1 }).toISOString();
    api<Lesson[]>(`/lessons?start=${start}&end=${end}`).then(setLessons).catch(console.error);
  };

  useEffect(() => {
    load();
    api<Student[]>('/students').then(setStudents).catch(console.error);
    api<Instructor[]>('/instructors').then(setInstructors).catch(console.error);
    api<Vehicle[]>('/vehicles').then(setVehicles).catch(console.error);
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const start = new Date(`${form.date}T${form.startTime}`);
    const end = new Date(start.getTime() + form.hours * 60 * 60 * 1000);
    await api('/lessons', {
      method: 'POST',
      body: JSON.stringify({
        studentId: form.studentId,
        instructorId: form.instructorId,
        vehicleId: form.vehicleId || undefined,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
        type: form.type,
        hours: form.hours,
      }),
    });
    setShowForm(false);
    load();
  };

  const markComplete = async (id: string) => {
    await api(`/lessons/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'COMPLETED' }) });
    load();
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Planning des leçons</h1>
          <p className="text-gray-500">Semaine du {format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'dd MMM', { locale: fr })}</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Planifier une leçon
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-4">Nouvelle leçon</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Élève</label>
              <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} className="input" required>
                <option value="">Sélectionner...</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.user.firstName} {s.user.lastName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Moniteur</label>
              <select value={form.instructorId} onChange={(e) => setForm({ ...form, instructorId: e.target.value })} className="input" required>
                <option value="">Sélectionner...</option>
                {instructors.map((i) => (
                  <option key={i.id} value={i.id}>{i.user.firstName} {i.user.lastName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Véhicule</label>
              <select value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })} className="input">
                <option value="">Aucun</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>{v.brand} {v.model} ({v.plateNumber})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Heure de début</label>
              <input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Durée (heures)</label>
              <input type="number" min={0.5} step={0.5} value={form.hours} onChange={(e) => setForm({ ...form, hours: parseFloat(e.target.value) })} className="input" />
            </div>
            <div className="col-span-2 flex gap-2">
              <button type="submit" className="btn-primary">Planifier</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {lessons.length === 0 ? (
          <div className="card text-center text-gray-500 py-12">Aucune leçon cette semaine</div>
        ) : (
          lessons.map((lesson) => (
            <div key={lesson.id} className="card flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {lesson.student.user.firstName} {lesson.student.user.lastName}
                </p>
                <p className="text-sm text-gray-500">
                  Moniteur : {lesson.instructor.user.firstName} {lesson.instructor.user.lastName}
                  {lesson.vehicle && ` • ${lesson.vehicle.brand} ${lesson.vehicle.model}`}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-medium">{format(new Date(lesson.startTime), 'EEE dd MMM HH:mm', { locale: fr })}</p>
                  <p className="text-sm text-gray-500">{lesson.hours}h • {lesson.type}</p>
                </div>
                <span className={`badge ${statusColors[lesson.status]}`}>{lesson.status}</span>
                {lesson.status === 'SCHEDULED' && (
                  <button onClick={() => markComplete(lesson.id)} className="btn-primary text-sm py-1">
                    Terminer
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
