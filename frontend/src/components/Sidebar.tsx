import { NavLink } from 'react-router-dom';
import { User } from '../types';

interface NavItem { to: string; label: string; icon: React.ReactNode; }

const GridIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
const ReceiptIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M8 10h8M8 14h4"/></svg>;
const ClipboardIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M9 12h6M9 16h4"/></svg>;
const PlusIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;

export default function Sidebar({ user }: { user: User }) {
  const isManager = user.role === 'MANAGER';
  const navItems: NavItem[] = [
    { to: '/dashboard', label: 'Dashboard', icon: <GridIcon /> },
    { to: '/expenses', label: 'My Expenses', icon: <ReceiptIcon /> },
    { to: '/expenses/new', label: 'New Expense', icon: <PlusIcon /> },
  ];
  if (isManager) navItems.push({ to: '/review', label: 'Review Expenses', icon: <ClipboardIcon /> });

  return (
    <aside className="w-56 min-h-screen bg-slate-900 flex flex-col">
      <div className="px-5 py-5 border-b border-slate-700">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="2.5"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/></svg>
          </div>
          <span className="text-white font-semibold text-sm tracking-tight leading-tight">Expense<br/>Tracker</span>
        </div>
      </div>
      <div className="px-5 py-3 border-b border-slate-700">
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${isManager ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' : 'bg-sky-400/10 text-sky-400 border border-sky-400/20'}`}>
          {isManager ? 'Manager' : 'Employee'}
        </span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${isActive ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            {item.icon}{item.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-5 py-4 border-t border-slate-700">
        <p className="text-slate-300 text-sm font-medium truncate">{user.firstName} {user.lastName}</p>
        <p className="text-slate-500 text-xs truncate mt-0.5">{user.email}</p>
      </div>
    </aside>
  );
}
