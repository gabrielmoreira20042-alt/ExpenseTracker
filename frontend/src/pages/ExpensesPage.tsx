import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { expenseService } from '../services/expenseService';
import { Expense } from '../types';
import ExpenseTable from '../components/ExpenseTable';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    expenseService.getMyExpenses().then(setExpenses).catch(() => setError('Failed to load expenses')).finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">My Expenses</h1>
          <p className="text-sm text-slate-500 mt-0.5">All your submitted expenses</p>
        </div>
        <Link to="/expenses/new" className="btn-primary">+ New Expense</Link>
      </div>
      {isLoading ? (
        <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
      ) : error ? (
        <div className="card p-6 text-center text-sm text-red-500">{error}</div>
      ) : (
        <ExpenseTable expenses={expenses} />
      )}
    </div>
  );
}
