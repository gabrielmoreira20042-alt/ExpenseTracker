import { DashboardStats } from '../types';

interface DashboardCardsProps { stats: DashboardStats; isManager: boolean; }

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(amount);
}

function StatCard({ label, value, accent, isMono = false }: { label: string; value: string | number; accent: string; isMono?: boolean }) {
  return (
    <div className="card p-5">
      <div className={`w-1.5 h-8 rounded-full mb-4 ${accent}`} />
      <p className={`text-2xl font-semibold text-slate-900 ${isMono ? 'font-mono' : ''}`}>{value}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}

export default function DashboardCards({ stats, isManager }: DashboardCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label={isManager ? 'Total Submitted' : 'Total Submitted'} value={stats.totalExpenses} accent="bg-slate-400" />
      <StatCard label="Pending Review" value={stats.pendingExpenses} accent="bg-amber-400" />
      <StatCard label="Approved" value={stats.approvedExpenses} accent="bg-emerald-400" />
      <StatCard label="Total Approved" value={formatCurrency(stats.totalApprovedAmount)} accent="bg-sky-400" isMono />
    </div>
  );
}
