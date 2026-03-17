import { useEffect, useState } from 'react';
import { expenseService } from '../services/expenseService';
import { Expense, ReviewRequest } from '../types';
import ExpenseTable from '../components/ExpenseTable';
import ReviewModal from '../components/ReviewModal';
import LoadingSpinner from '../components/LoadingSpinner';

type FilterStatus = 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED';
const filters: { value: FilterStatus; label: string }[] = [
  { value: 'ALL', label: 'All' }, { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' }, { value: 'REJECTED', label: 'Rejected' },
];

export default function ReviewExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<FilterStatus>('ALL');
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

  const fetchExpenses = (status: FilterStatus) => {
    setIsLoading(true);
    expenseService.getAllExpenses(status === 'ALL' ? undefined : status)
      .then(setExpenses).catch(() => setError('Failed to load expenses')).finally(() => setIsLoading(false));
  };

  useEffect(() => { fetchExpenses(filter); }, [filter]);

  const handleReview = async (id: number, data: ReviewRequest) => {
    await expenseService.reviewExpense(id, data);
    fetchExpenses(filter);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Review Expenses</h1>
        <p className="text-sm text-slate-500 mt-0.5">Approve or reject employee expense submissions</p>
      </div>
      <div className="flex gap-1 bg-slate-100 p-1 rounded-lg w-fit">
        {filters.map((f) => (
          <button key={f.value} onClick={() => setFilter(f.value)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === f.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            {f.label}
          </button>
        ))}
      </div>
      {isLoading ? (
        <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
      ) : error ? (
        <div className="card p-6 text-center text-sm text-red-500">{error}</div>
      ) : (
        <ExpenseTable expenses={expenses} showUser onReview={(expense) => setSelectedExpense(expense)} />
      )}
      {selectedExpense && (
        <ReviewModal expense={selectedExpense} onClose={() => setSelectedExpense(null)} onSubmit={handleReview} />
      )}
    </div>
  );
}
