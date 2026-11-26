import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, BookOpen, Car, CreditCard, Bell, BarChart3, LogOut, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const schoolNav = [
  { to: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { to: '/students', label: 'Élèves', icon: Users },
  { to: '/lessons', label: 'Planning', icon: Calendar },
  { to: '/bookings', label: 'Réservations', icon: BookOpen },
  { to: '/vehicles', label: 'Véhicules', icon: Car },
  { to: '/payments', label: 'Paiements', icon: CreditCard },
  { to: '/notifications', label: 'Alertes', icon: Bell },
  { to: '/reports', label: 'Rapports', icon: BarChart3 },
];

const superNav = [
  { to: '/schools', label: 'Auto-écoles', icon: Building2 },
  { to: '/notifications', label: 'Alertes', icon: Bell },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const isSuper = user?.role === 'SUPER_ADMIN';
  const nav = isSuper ? superNav : schoolNav;

  return (
    <aside className="w-64 bg-[#0b1f17] text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#e31c23] rounded-lg flex items-center justify-center font-bold text-lg">P</div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">Permi+</h1>
            <p className="text-xs text-white/50">{isSuper ? 'Super Admin' : user?.drivingSchool?.name || 'Auto-école'}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${isActive ? 'bg-[#e31c23]' : 'text-white/70 hover:bg-white/10'}`
          }>
            <Icon size={20} />{label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <p className="px-3 text-sm font-medium">{user?.firstName} {user?.lastName}</p>
        <p className="px-3 text-xs text-white/50 mb-2">{user?.email}</p>
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/70 hover:bg-white/10 w-full">
          <LogOut size={20} /><span className="text-sm">Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
