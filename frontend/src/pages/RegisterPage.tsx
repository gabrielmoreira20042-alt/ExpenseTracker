import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { AuthResponse } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';

interface RegisterPageProps { onLogin: (auth: AuthResponse) => void; }

export default function RegisterPage({ onLogin }: RegisterPageProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setIsLoading(true);
    try { const auth = await authService.register(form); onLogin(auth); navigate('/dashboard'); }
    catch (err: unknown) { const ax = err as { response?: { data?: { message?: string } } }; setError(ax.response?.data?.message ?? 'Registration failed. Please try again.'); }
    finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center mx-auto mb-3">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/></svg>
          </div>
          <h1 className="text-xl font-semibold text-slate-900">Create an account</h1>
          <p className="text-sm text-slate-500 mt-1">Join as an employee</p>
        </div>
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">First name</label>
                <input name="firstName" type="text" value={form.firstName} onChange={handleChange} placeholder="Alice" className="input-field" required />
              </div>
              <div>
                <label className="label">Last name</label>
                <input name="lastName" type="text" value={form.lastName} onChange={handleChange} placeholder="Smith" className="input-field" required />
              </div>
            </div>
            <div>
              <label className="label">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" className="input-field" required />
            </div>
            <div>
              <label className="label">Password</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" className="input-field" required minLength={6} />
            </div>
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded-lg">{error}</div>}
            <button type="submit" className="btn-primary w-full py-2.5" disabled={isLoading}>
              {isLoading ? <span className="flex items-center justify-center gap-2"><LoadingSpinner size="sm" /> Creating account...</span> : 'Create Account'}
            </button>
          </form>
        </div>
        <p className="text-center text-sm text-slate-500 mt-4">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-slate-800 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
