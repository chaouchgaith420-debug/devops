import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('superadmin@permiplus.tn');
  const [password, setPassword] = useState('SuperAdmin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try { await login(email, password); }
    catch (err) { setError(err instanceof Error ? err.message : 'Erreur'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0b1f17 0%, #163d2c 45%, #e31c23 140%)' }}>
      <div className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, #fff 0, transparent 35%), radial-gradient(circle at 80% 80%, #e31c23 0, transparent 40%)' }} />
      <div className="relative bg-white/95 backdrop-blur rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#e31c23] rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">P+</div>
          <h1 className="text-3xl font-bold tracking-tight text-[#0b1f17]">Permi+</h1>
          <p className="text-gray-500 mt-1">Plateforme des auto-écoles en Tunisie</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mot de passe</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input" required />
          </div>
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg bg-[#e31c23] text-white font-medium hover:bg-[#c4181e] disabled:opacity-60">
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
        <div className="mt-5 text-xs text-gray-500 space-y-1 text-center">
          <p>Super Admin : superadmin@permiplus.tn / SuperAdmin123</p>
          <p>Admin école : admin@carthage.permiplus.tn / admin123</p>
        </div>
      </div>
    </div>
  );
}
