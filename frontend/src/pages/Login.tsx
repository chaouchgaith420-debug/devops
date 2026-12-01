import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0b1f17 0%, #163d2c 45%, #e31c23 140%)' }}>
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, #fff 0, transparent 35%), radial-gradient(circle at 80% 80%, #e31c23 0, transparent 40%)' }} />
      <div className="relative bg-white/95 backdrop-blur rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
        <div className="w-16 h-16 bg-[#e31c23] rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">P+</div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0b1f17]">Permi+</h1>
        <p className="text-gray-500 mt-1">Plateforme des auto-écoles en Tunisie</p>
        <p className="text-sm text-gray-500 mt-6">Mode local : aucun mot de passe, les données restent dans le navigateur.</p>
        <button type="button" onClick={() => login()} className="w-full mt-6 py-3 rounded-lg bg-[#e31c23] text-white font-medium hover:bg-[#c4181e]">
          Entrer
        </button>
      </div>
    </div>
  );
}
