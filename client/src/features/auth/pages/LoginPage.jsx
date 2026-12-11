import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../shared/hooks/useAuth';
import { AuthService } from '../services/authService';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { Flower2, ShieldCheck, Store } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await AuthService.loginUser({ username, password });
      const userProfile = await AuthService.getProfile();
      login(userProfile);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Credenciales incorrectas o error en el servidor.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-xl w-full max-w-sm mx-auto">
        
        <div className="text-center mb-6">
          <div className="mx-auto w-12 h-12 rounded-xl bg-rose-600 flex items-center justify-center text-white shadow-sm mb-3">
            <Flower2 size={26} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Lotus POS & ERP
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Punto de Venta e Inventarios
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="username"
            label="Usuario"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin o cajero"
            autoComplete="username"
            required
            disabled={loading}
          />

          <Input
            id="password"
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            required
            disabled={loading}
          />

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 font-medium text-slate-600 dark:text-slate-400 cursor-pointer">
              <input 
                id="remember-me" 
                name="remember-me" 
                type="checkbox"
                className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-slate-300 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-800"
              />
              Recordar mi sesión
            </label>
          </div>
          
          {error && (
            <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <div className="pt-2">
            <Button type="submit" fullWidth={true} disabled={loading}>
              {loading ? 'Iniciando...' : 'Iniciar Sesión'}
            </Button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 font-medium">
          <span className="flex items-center gap-1">
            <ShieldCheck size={13} className="text-emerald-500" /> Seguro
          </span>
          <span className="flex items-center gap-1">
            <Store size={13} className="text-rose-600 dark:text-rose-400" /> Sucursal 101
          </span>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
