import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Check, X } from 'lucide-react';

export default function Bookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const load = () => api<any[]>('/bookings').then(setBookings);
  useEffect(() => { load(); }, []);
  const update = (id: string, bookingStatus: string) => api(`/bookings/${id}`, { method: 'PATCH', body: JSON.stringify({ bookingStatus }) }).then(load);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Réservations</h1>
      <div className="space-y-3">
        {bookings.map(b => (
          <div key={b.id} className="card flex justify-between items-center">
            <div><p className="font-medium">{b.student?.user?.firstName} {b.student?.user?.lastName}</p><p className="text-sm text-gray-500">{b.preferredTime} • {b.duration}h</p></div>
            <div className="flex items-center gap-3">
              <span className="badge bg-yellow-100 text-yellow-700">{b.status}</span>
              {b.status === 'PENDING' && (<><button onClick={() => update(b.id, 'CONFIRMED')} className="p-2 bg-green-100 text-green-600 rounded-lg"><Check size={18} /></button><button onClick={() => update(b.id, 'REJECTED')} className="p-2 bg-red-100 text-red-600 rounded-lg"><X size={18} /></button></>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
