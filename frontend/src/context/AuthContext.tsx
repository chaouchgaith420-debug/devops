import { createContext, useContext, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface DrivingSchool {
  id: string;
  name: string;
  city?: string;
  status?: string;
}

interface User {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
  drivingSchool?: DrivingSchool | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email?: string, password?: string) => Promise<void>;
  logout: () => void;
}

const DEMO_USER: User = {
  id: 'admin-local',
  email: 'admin@carthage.permiplus.tn',
  role: 'ADMIN',
  firstName: 'Amine',
  lastName: 'Ben Salah',
  drivingSchool: { id: 'school-carthage', name: 'Auto-Ecole Carthage', city: 'Tunis', status: 'ACTIVE' },
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

function homeFor(role: string) {
  return role === 'SUPER_ADMIN' ? '/schools' : '/dashboard';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(DEMO_USER);
  const navigate = useNavigate();

  const login = async () => {
    setUser(DEMO_USER);
    navigate(homeFor(DEMO_USER.role));
  };

  const logout = () => {
    setUser(null);
    navigate('/login');
  };

  return <AuthContext.Provider value={{ user, loading: false, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
