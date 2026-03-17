import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { expenseService } from '../services/expenseService';
import { DashboardStats, User } from '../types';
import DashboardCards from '../components/DashboardCards';
import LoadingSpinner from '../components/LoadingSpinner';

interface DashboardPageProps { user: User; }

export default function DashboardPage({ user }: DashboardPageProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const isManager = user.role === 'MANAGER';

  useEffect(() => {
    expenseService.getDashboardStats().then(setStats).catch(() => setError('Failed to load dashboard stats')).finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">{isManager ? 'Company-wide expense overview' : 'Your expense summary'}</p>
        </div>
        {!isManager && <Link to="/expenses/new" className="btn-primary">+ New Expense</Link>}
      </div>
      {isLoading ? (
        <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
      ) : error ? (
        <div className="card p-6 text-center text-sm text-red-500">{error}</div>
      ) : stats ? (
        <DashboardCards stats={stats} isManager={isManager} />
      ) : null}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {!isManager && (
          <Link to="/expenses" className="card p-5 hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between">
              <div><p className="font-medium text-slate-800 text-sm">My Expenses</p><p className="text-xs text-slate-500 mt-0.5">View and track all your submissions</p></div>
              <svg className="text-slate-300 group-hover:text-slate-500 transition-colors" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </Link>
        )}
        {isManager && (
          <Link to="/review" className="card p-5 hover:shadow-md transition-shadow group">
            <div className="flex items-center justify-between">
              <div><p className="font-medium text-slate-800 text-sm">Review Expenses</p><p className="text-xs text-slate-500 mt-0.5">Approve or reject pending expenses</p></div>
              <svg className="text-slate-300 group-hover:text-slate-500 transition-colors" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </Link>
        )}
        <Link to="/expenses/new" className="card p-5 hover:shadow-md transition-shadow group">
          <div className="flex items-center justify-between">
            <div><p className="font-medium text-slate-800 text-sm">Submit New Expense</p><p className="text-xs text-slate-500 mt-0.5">Record a new work expense</p></div>
            <svg className="text-slate-300 group-hover:text-slate-500 transition-colors" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </div>
        </Link>
      </div>
    </div>
  );
}
