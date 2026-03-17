import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { AuthResponse } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

interface LoginPageProps { onLogin: (auth: AuthResponse) => void; }

export default function LoginPage({ onLogin }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setIsLoading(true);
    try { const auth = await authService.login({ email, password }); onLogin(auth); navigate('/dashboard'); }
    catch (err: unknown) { const ax = err as { response?: { data?: { message?: string } } }; setError(ax.response?.data?.message ?? 'Invalid email or password'); }
    finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center mx-auto mb-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/></svg>
          </div>
          <h1 className="text-xl font-semibold text-slate-900">Smart Expense Tracker</h1>
          <p className="text-sm text-slate-500 mt-1">Sign in to your account</p>
        </div>
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="input-field" required />
            </div>
            <div>
              <label className="label">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-field" required />
            </div>
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded-lg">{error}</div>}
            <button type="submit" className="btn-primary w-full py-2.5" disabled={isLoading}>
              {isLoading ? <span className="flex items-center justify-center gap-2"><LoadingSpinner size="sm" /> Signing in...</span> : 'Sign In'}
            </button>
          </form>
        </div>
        <p className="text-center text-sm text-slate-500 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-slate-800 hover:underline">Register</Link>
        </p>
        <div className="mt-4 card p-4">
          <p className="text-xs font-medium text-slate-500 mb-2">Demo accounts</p>
          <div className="space-y-1 text-xs text-slate-500 font-mono">
            <p>alice@company.com — Employee</p>
            <p>carol@company.com — Manager</p>
            <p className="text-slate-400">password: password123</p>
          </div>
        </div>
      </div>
    </div>
  );
}
