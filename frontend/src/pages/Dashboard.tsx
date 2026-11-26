import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Users, Calendar, Car, CreditCard, AlertTriangle, BookOpen } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { api('/dashboard').then(setData).catch(console.error); }, []);

  if (!data) return <div className="flex justify-center h-64 items-center"><div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;

  const stats = data.stats;
  const cards = [
    { key: 'activeStudents', label: 'Élèves actifs', icon: Users, color: 'bg-blue-500' },
    { key: 'lessonsThisWeek', label: 'Leçons cette semaine', icon: Calendar, color: 'bg-green-500' },
    { key: 'availableVehicles', label: 'Véhicules dispo', icon: Car, color: 'bg-purple-500' },
    { key: 'revenueThisMonth', label: 'Revenus du mois', icon: CreditCard, color: 'bg-orange-500', suffix: ' TND' },
    { key: 'pendingBookings', label: 'Réservations en attente', icon: BookOpen, color: 'bg-yellow-500' },
    { key: 'overduePayments', label: 'Paiements en retard', icon: AlertTriangle, color: 'bg-red-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Tableau de bord</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {cards.map(({ key, label, icon: Icon, color, suffix }) => (
          <div key={key} className="card flex items-center gap-4">
            <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}><Icon size={24} className="text-white" /></div>
            <div><p className="text-2xl font-bold">{stats[key]}{suffix || ''}</p><p className="text-sm text-gray-500">{label}</p></div>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold mb-4">Prochaines leçons</h2>
          {(data.upcomingLessons || []).map((l: any) => (
            <div key={l.id} className="flex justify-between p-3 bg-gray-50 rounded-lg mb-2">
              <div><p className="font-medium text-sm">{l.student?.user?.firstName} {l.student?.user?.lastName}</p></div>
              <p className="text-sm">{format(new Date(l.startTime), 'dd MMM HH:mm', { locale: fr })}</p>
            </div>
          ))}
        </div>
        <div className="card">
          <h2 className="font-semibold mb-4">Alertes</h2>
          {(data.alerts || []).map((a: any, i: number) => (
            <div key={i} className={`p-3 rounded-lg text-sm mb-2 ${a.type === 'danger' ? 'bg-red-50 text-red-700' : a.type === 'warning' ? 'bg-yellow-50 text-yellow-700' : 'bg-blue-50 text-blue-700'}`}>{a.message}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
