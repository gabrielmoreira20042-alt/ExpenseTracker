import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { expenseService } from '../services/expenseService';
import { ExpenseRequest } from '../types';
import ExpenseForm from '../components/ExpenseForm';

export default function NewExpensePage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (data: ExpenseRequest) => {
    setIsLoading(true); setError('');
    try {
      await expenseService.createExpense(data);
      setSuccessMessage('Expense submitted successfully!');
      setTimeout(() => navigate('/expenses'), 1500);
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string } } };
      setError(ax.response?.data?.message ?? 'Failed to submit expense. Please try again.');
    } finally { setIsLoading(false); }
  };

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <div>
        <Link to="/expenses" className="text-sm text-slate-500 hover:text-slate-700 transition-colors inline-flex items-center gap-1 mb-3">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          Back to expenses
        </Link>
        <h1 className="text-xl font-semibold text-slate-900">New Expense</h1>
        <p className="text-sm text-slate-500 mt-0.5">Submit a work expense for approval</p>
      </div>
      {successMessage && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-lg">{successMessage}</div>}
      {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>}
      <div className="card p-6">
        <ExpenseForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
