'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Calendar,
  BookOpen,
  Car,
  CreditCard,
  Bell,
  BarChart3,
  LogOut,
  GraduationCap,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { href: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { href: '/students', label: 'Élèves', icon: Users },
  { href: '/lessons', label: 'Planning', icon: Calendar },
  { href: '/bookings', label: 'Réservations', icon: BookOpen },
  { href: '/vehicles', label: 'Véhicules', icon: Car },
  { href: '/payments', label: 'Paiements', icon: CreditCard },
  { href: '/notifications', label: 'Alertes', icon: Bell },
  { href: '/reports', label: 'Rapports', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1 className="font-bold text-lg">AutoÉcole</h1>
            <p className="text-xs text-gray-400">Gestion</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${
                active ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <div className="px-3 py-2 mb-2">
          <p className="text-sm font-medium">{user?.firstName} {user?.lastName}</p>
          <p className="text-xs text-gray-400">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 w-full transition"
        >
          <LogOut size={20} />
          <span className="text-sm">Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
