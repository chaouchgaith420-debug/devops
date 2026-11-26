'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { Plus } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Payment {
  id: string;
  amount: number;
  method: string;
  status: string;
  dueDate: string | null;
  paidAt: string | null;
  description: string | null;
  createdAt: string;
  student: { user: { firstName: string; lastName: string } };
}

interface Student { id: string; user: { firstName: string; lastName: string } }

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  PAID: 'bg-green-100 text-green-700',
  OVERDUE: 'bg-red-100 text-red-700',
  REFUNDED: 'bg-gray-100 text-gray-500',
};

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ studentId: '', amount: 0, method: 'cash', description: '', status: 'PENDING' });

  const load = () => api<Payment[]>('/payments').then(setPayments).catch(console.error);
  useEffect(() => {
    load();
    api<Student[]>('/students').then(setStudents).catch(console.error);
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await api('/payments', { method: 'POST', body: JSON.stringify(form) });
    setShowForm(false);
    load();
  };

  const totalPaid = payments.filter((p) => p.status === 'PAID').reduce((s, p) => s + p.amount, 0);
  const totalPending = payments.filter((p) => p.status === 'PENDING').reduce((s, p) => s + p.amount, 0);

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Suivi des paiements</h1>
          <p className="text-gray-500">Gérez les factures et encaissements</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Nouveau paiement
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card">
          <p className="text-sm text-gray-500">Total encaissé</p>
          <p className="text-2xl font-bold text-green-600">{totalPaid.toFixed(2)} €</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500">En attente</p>
          <p className="text-2xl font-bold text-yellow-600">{totalPending.toFixed(2)} €</p>
        </div>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="font-semibold mb-4">Enregistrer un paiement</h2>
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
              <label className="block text-sm font-medium mb-1">Montant (€)</label>
              <input type="number" min={0} step={0.01} value={form.amount} onChange={(e) => setForm({ ...form, amount: parseFloat(e.target.value) })} className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Méthode</label>
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className="input">
                <option value="cash">Espèces</option>
                <option value="card">Carte</option>
                <option value="transfer">Virement</option>
                <option value="check">Chèque</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Statut</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input">
                <option value="PENDING">En attente</option>
                <option value="PAID">Payé</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Description</label>
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input" placeholder="Forfait 20h, examen..." />
            </div>
            <div className="col-span-2 flex gap-2">
              <button type="submit" className="btn-primary">Enregistrer</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Annuler</button>
            </div>
          </form>
        </div>
      )}

      <div className="card overflow-hidden p-0">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['Élève', 'Montant', 'Méthode', 'Statut', 'Date'].map((h) => (
                <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase px-6 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {payments.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{p.student.user.firstName} {p.student.user.lastName}</td>
                <td className="px-6 py-4 font-semibold">{p.amount.toFixed(2)} €</td>
                <td className="px-6 py-4 text-sm capitalize">{p.method}</td>
                <td className="px-6 py-4"><span className={`badge ${statusColors[p.status]}`}>{p.status}</span></td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {p.paidAt ? format(new Date(p.paidAt), 'dd MMM yyyy', { locale: fr }) : format(new Date(p.createdAt), 'dd MMM yyyy', { locale: fr })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
