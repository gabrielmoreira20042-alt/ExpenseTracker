import { ExpenseStatus } from '../types';

const config: Record<ExpenseStatus, { label: string; classes: string }> = {
  PENDING:  { label: 'Pending',  classes: 'bg-amber-50 text-amber-700 border border-amber-200' },
  APPROVED: { label: 'Approved', classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  REJECTED: { label: 'Rejected', classes: 'bg-red-50 text-red-700 border border-red-200' },
};

export default function StatusBadge({ status }: { status: ExpenseStatus }) {
  const { label, classes } = config[status];
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${classes}`}>{label}</span>;
}
