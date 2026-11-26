'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import {
  Users,
  Calendar,
  Car,
  CreditCard,
  AlertTriangle,
  TrendingUp,
  BookOpen,
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface DashboardData {
  stats: {
    totalStudents: number;
    activeStudents: number;
    totalInstructors: number;
    totalVehicles: number;
    availableVehicles: number;
    lessonsThisWeek: number;
    lessonsThisMonth: number;
    pendingBookings: number;
    overduePayments: number;
    revenueThisMonth: number;
  };
  upcomingLessons: Array<{
    id: string;
    startTime: string;
    type: string;
    student: { user: { firstName: string; lastName: string } };
    instructor: { user: { firstName: string; lastName: string } };
    vehicle: { brand: string; model: string } | null;
  }>;
  alerts: Array<{ type: string; message: string }>;
}

const statCards = [
  { key: 'activeStudents', label: 'Élèves actifs', icon: Users, color: 'bg-blue-500' },
  { key: 'lessonsThisWeek', label: 'Leçons cette semaine', icon: Calendar, color: 'bg-green-500' },
  { key: 'availableVehicles', label: 'Véhicules dispo', icon: Car, color: 'bg-purple-500' },
  { key: 'revenueThisMonth', label: 'Revenus du mois', icon: CreditCard, color: 'bg-orange-500', suffix: '€' },
  { key: 'pendingBookings', label: 'Réservations en attente', icon: BookOpen, color: 'bg-yellow-500' },
  { key: 'overduePayments', label: 'Paiements en retard', icon: AlertTriangle, color: 'bg-red-500' },
];

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    api<DashboardData>('/dashboard').then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500">Vue d&apos;ensemble de votre auto-école</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map(({ key, label, icon: Icon, color, suffix }) => (
          <div key={key} className="card flex items-center gap-4">
            <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
              <Icon size={24} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {data.stats[key as keyof typeof data.stats]}
                {suffix || ''}
              </p>
              <p className="text-sm text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar size={20} className="text-blue-600" />
            Prochaines leçons
          </h2>
          {data.upcomingLessons.length === 0 ? (
            <p className="text-gray-500 text-sm">Aucune leçon planifiée</p>
          ) : (
            <div className="space-y-3">
              {data.upcomingLessons.map((lesson) => (
                <div key={lesson.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">
                      {lesson.student.user.firstName} {lesson.student.user.lastName}
                    </p>
                    <p className="text-xs text-gray-500">
                      Moniteur : {lesson.instructor.user.firstName} {lesson.instructor.user.lastName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {format(new Date(lesson.startTime), 'dd MMM HH:mm', { locale: fr })}
                    </p>
                    {lesson.vehicle && (
                      <p className="text-xs text-gray-500">
                        {lesson.vehicle.brand} {lesson.vehicle.model}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-orange-600" />
            Alertes
          </h2>
          {data.alerts.length === 0 ? (
            <p className="text-gray-500 text-sm">Aucune alerte</p>
          ) : (
            <div className="space-y-2">
              {data.alerts.map((alert, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg text-sm ${
                    alert.type === 'danger'
                      ? 'bg-red-50 text-red-700'
                      : alert.type === 'warning'
                      ? 'bg-yellow-50 text-yellow-700'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {alert.message}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
