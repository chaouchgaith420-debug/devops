import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Reports() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { api('/reports').then(setData); }, []);
  if (!data) return null;
  const stats = data.stats || {};
  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Rapports</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><p className="text-sm text-gray-500">Élèves actifs</p><p className="text-3xl font-bold">{stats.activeStudents}</p></div>
        <div className="card"><p className="text-sm text-gray-500">Leçons ce mois</p><p className="text-3xl font-bold">{stats.lessonsThisMonth}</p></div>
        <div className="card"><p className="text-sm text-gray-500">Revenus</p><p className="text-3xl font-bold text-green-600">{stats.revenueThisMonth} TND</p></div>
      </div>
    </div>
  );
}
