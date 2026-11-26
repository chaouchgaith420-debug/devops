'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { Bell, CheckCheck } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const load = () => api<Notification[]>('/notifications').then(setNotifications).catch(console.error);
  useEffect(() => { load(); }, []);

  const markAllRead = async () => {
    await api('/notifications/read-all', { method: 'PATCH' });
    load();
  };

  const typeColors: Record<string, string> = {
    info: 'border-l-blue-500',
    success: 'border-l-green-500',
    warning: 'border-l-yellow-500',
    danger: 'border-l-red-500',
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Alertes et notifications</h1>
          <p className="text-gray-500">{notifications.filter((n) => !n.read).length} non lue(s)</p>
        </div>
        <button onClick={markAllRead} className="btn-secondary flex items-center gap-2">
          <CheckCheck size={18} /> Tout marquer comme lu
        </button>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="card text-center text-gray-500 py-12">
            <Bell size={40} className="mx-auto mb-3 text-gray-300" />
            Aucune notification
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              className={`card border-l-4 ${typeColors[n.type] || 'border-l-gray-300'} ${!n.read ? 'bg-blue-50' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                </div>
                <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                  {format(new Date(n.createdAt), 'dd MMM HH:mm', { locale: fr })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
