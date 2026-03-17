import { useState } from 'react';
import { Expense, ReviewRequest } from '../types';
import StatusBadge from './StatusBadge';
import LoadingSpinner from './LoadingSpinner';

interface ReviewModalProps { expense: Expense; onClose: () => void; onSubmit: (id: number, data: ReviewRequest) => Promise<void>; }

const fmt = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

export default function ReviewModal({ expense, onClose, onSubmit }: ReviewModalProps) {
  const [decision, setDecision] = useState<'APPROVED' | 'REJECTED' | ''>('');
  const [comment, setComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decision) { setError('Please select Approve or Reject'); return; }
    setIsLoading(true);
    try { await onSubmit(expense.id, { status: decision, comment }); onClose(); }
    catch { setError('Something went wrong. Please try again.'); }
    finally { setIsLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-md p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-slate-900">Review Expense</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 mb-5 space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-slate-800 text-sm">{expense.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{expense.userFullName}</p>
            </div>
            <StatusBadge status={expense.status} />
          </div>
          {expense.description && <p className="text-xs text-slate-500">{expense.description}</p>}
          <p className="font-mono font-semibold text-slate-900">{fmt(expense.amount)}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <p className="label mb-2">Decision</p>
            <div className="flex gap-3">
              <button type="button" onClick={() => setDecision('APPROVED')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${decision === 'APPROVED' ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-200'}`}>
                ✓ Approve
              </button>
              <button type="button" onClick={() => setDecision('REJECTED')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition-all ${decision === 'REJECTED' ? 'bg-red-50 border-red-300 text-red-700' : 'bg-white border-slate-200 text-slate-600 hover:border-red-200'}`}>
                ✕ Reject
              </button>
            </div>
          </div>
          <div>
            <label className="label">Comment <span className="text-slate-400 font-normal">(optional)</span></label>
            <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Leave a note for the employee..." className="input-field resize-none" />
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1" disabled={isLoading}>
              {isLoading ? <span className="flex items-center justify-center gap-2"><LoadingSpinner size="sm" /> Saving...</span> : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
