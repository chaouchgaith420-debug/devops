import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function Notifications() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => { api<any[]>('/notifications').then(setItems); }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Notifications</h1>
      <div className="space-y-3">
        {items.map(n => (
          <div key={n.id} className={`card border-l-4 border-l-blue-500 ${!n.read ? 'bg-blue-50' : ''}`}>
            <p className="font-medium">{n.title}</p><p className="text-sm text-gray-600">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
