'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { api } from '@/lib/api';
import { Check, X } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Booking {
  id: string;
  preferredDate: string;
  preferredTime: string;
  duration: number;
  status: string;
  notes: string | null;
  student: { user: { firstName: string; lastName: string; phone: string | null } };
  instructor: { user: { firstName: string; lastName: string } } | null;
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
  CANCELLED: 'bg-gray-100 text-gray-500',
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const load = () => api<Booking[]>('/bookings').then(setBookings).catch(console.error);
  useEffect(() => { load(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await api(`/bookings/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    load();
  };

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Réservations</h1>
        <p className="text-gray-500">Gérez les demandes de séances</p>
      </div>

      <div className="space-y-3">
        {bookings.length === 0 ? (
          <div className="card text-center text-gray-500 py-12">Aucune réservation</div>
        ) : (
          bookings.map((b) => (
            <div key={b.id} className="card flex items-center justify-between">
              <div>
                <p className="font-medium">{b.student.user.firstName} {b.student.user.lastName}</p>
                <p className="text-sm text-gray-500">
                  {format(new Date(b.preferredDate), 'EEEE dd MMMM yyyy', { locale: fr })} à {b.preferredTime}
                  {' • '}{b.duration}h
                </p>
                {b.notes && <p className="text-sm text-gray-400 mt-1">{b.notes}</p>}
              </div>
              <div className="flex items-center gap-3">
                <span className={`badge ${statusColors[b.status]}`}>{b.status}</span>
                {b.status === 'PENDING' && (
                  <>
                    <button onClick={() => updateStatus(b.id, 'CONFIRMED')} className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200">
                      <Check size={18} />
                    </button>
                    <button onClick={() => updateStatus(b.id, 'REJECTED')} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200">
                      <X size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}
