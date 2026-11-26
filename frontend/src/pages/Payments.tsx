import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Plus } from 'lucide-react';

export default function Payments() {
  const [payments, setPayments] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const load = () => api<any[]>('/payments').then(setPayments);
  useEffect(() => { load(); api<any[]>('/students').then(setStudents); }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Paiements</h1>
      <div className="card overflow-hidden p-0">
        <table className="w-full">
          <thead className="bg-gray-50"><tr>{['Élève', 'Montant', 'Statut'].map(h => <th key={h} className="text-left px-6 py-3 text-xs text-gray-500 uppercase">{h}</th>)}</tr></thead>
          <tbody className="divide-y">
            {payments.map(p => (
              <tr key={p.id}><td className="px-6 py-4">{p.student?.user?.firstName} {p.student?.user?.lastName}</td><td className="px-6 py-4 font-semibold">{p.amount} TND</td><td className="px-6 py-4"><span className="badge bg-green-100 text-green-700">{p.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
