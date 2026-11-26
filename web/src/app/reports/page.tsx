'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface ReportData {
  period: string;
  lessonsByStatus: Array<{ status: string; _count: number }>;
  paymentsByStatus: Array<{ status: string; _count: number; _sum: { amount: number | null } }>;
  studentsByStatus: Array<{ status: string; _count: number }>;
  instructorStats: Array<{ name: string; lessons: number; hours: number }>;
  drivingHoursStats: { _avg: { drivingHours: number | null }; _sum: { drivingHours: number | null } };
  totalRevenue: number;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function ReportsPage() {
  const [data, setData] = useState<ReportData | null>(null);
  const [period, setPeriod] = useState('month');

  useEffect(() => {
    api<ReportData>(`/reports?period=${period}`).then(setData).catch(console.error);
  }, [period]);

  if (!data) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
        </div>
      </DashboardLayout>
    );
  }

  const lessonData = data.lessonsByStatus.map((l) => ({ name: l.status, value: l._count }));
  const studentData = data.studentsByStatus.map((s) => ({ name: s.status, value: s._count }));

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Rapports et statistiques</h1>
          <p className="text-gray-500">Analysez les performances de votre auto-école</p>
        </div>
        <select value={period} onChange={(e) => setPeriod(e.target.value)} className="input w-auto">
          <option value="week">Cette semaine</option>
          <option value="month">Ce mois</option>
          <option value="year">Cette année</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <p className="text-sm text-gray-500">Revenus totaux</p>
          <p className="text-3xl font-bold text-green-600">{data.totalRevenue.toFixed(2)} €</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500">Heures moyennes / élève</p>
          <p className="text-3xl font-bold text-blue-600">{(data.drivingHoursStats._avg.drivingHours || 0).toFixed(1)}h</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500">Total heures conduites</p>
          <p className="text-3xl font-bold text-purple-600">{(data.drivingHoursStats._sum.drivingHours || 0).toFixed(0)}h</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="font-semibold mb-4">Leçons par statut</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={lessonData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {lessonData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="font-semibold mb-4">Élèves par statut</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={studentData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {studentData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold mb-4">Performance des moniteurs</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.instructorStats}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="lessons" fill="#3b82f6" name="Leçons" />
            <Bar dataKey="hours" fill="#10b981" name="Heures" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardLayout>
  );
}
