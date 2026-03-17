import { Expense } from '../types';
import StatusBadge from './StatusBadge';

interface ExpenseTableProps { expenses: Expense[]; showUser?: boolean; onReview?: (expense: Expense) => void; }

const fmt = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
const categoryLabels: Record<string, string> = { MEALS: 'Meals', TRANSPORT: 'Transport', SUPPLIES: 'Supplies', TRAINING: 'Training', ACCOMMODATION: 'Accommodation', OTHER: 'Other' };

export default function ExpenseTable({ expenses, showUser = false, onReview }: ExpenseTableProps) {
  if (expenses.length === 0) {
    return <div className="card p-12 text-center"><p className="text-slate-400 text-sm">No expenses found.</p></div>;
  }
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              {showUser && <th className="text-left px-4 py-3 font-medium text-slate-500">Employee</th>}
              <th className="text-left px-4 py-3 font-medium text-slate-500">Title</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500">Category</th>
              <th className="text-right px-4 py-3 font-medium text-slate-500">Amount</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500">Status</th>
              <th className="text-left px-4 py-3 font-medium text-slate-500">Date</th>
              {onReview && <th className="text-left px-4 py-3 font-medium text-slate-500">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-slate-50 transition-colors">
                {showUser && <td className="px-4 py-3 text-slate-700 font-medium">{expense.userFullName}</td>}
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-800">{expense.title}</p>
                  {expense.description && <p className="text-slate-400 text-xs mt-0.5 truncate max-w-[200px]">{expense.description}</p>}
                </td>
                <td className="px-4 py-3 text-slate-600">{categoryLabels[expense.category] ?? expense.category}</td>
                <td className="px-4 py-3 text-right font-mono font-medium text-slate-800">{fmt(expense.amount)}</td>
                <td className="px-4 py-3"><StatusBadge status={expense.status} /></td>
                <td className="px-4 py-3 text-slate-500">{fmtDate(expense.createdAt)}</td>
                {onReview && (
                  <td className="px-4 py-3">
                    {expense.status === 'PENDING'
                      ? <button onClick={() => onReview(expense)} className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2 transition-colors">Review</button>
                      : <span className="text-xs text-slate-300">Reviewed</span>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
