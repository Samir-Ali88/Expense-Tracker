import { Link, NavLink } from 'react-router-dom';
import { Home, Info, ListOrdered, PieChart, Plus, User } from 'lucide-react';

export default function Sidebar({ onAddClick, displayName, email }) {
  const navItems = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/transactions', label: 'Transactions', icon: ListOrdered },
    { to: '/reports', label: 'Reports', icon: PieChart },
    { to: '/profile', label: 'Settings & Profile', icon: User },
    { to: '/about', label: 'About', icon: Info },
  ];

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 border-r border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-[#0a0a0f]/95 backdrop-blur-xl z-40">
      <div className="p-6">
        <Link
          to="/"
          className="flex items-center gap-3 mb-8 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl btn-primary flex items-center justify-center font-bold text-lg tracking-wider">
            S
          </div>
          <div className="leading-tight">
            <h1 className="text-lg font-bold tracking-[0.14em] text-ink-dark dark:text-ink-light group-hover:opacity-90 transition-opacity">
              SOLO
            </h1>
            <p className="text-[11px] font-medium tracking-wide text-ink-darkMuted dark:text-ink-muted">
              Expense Tracker
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onAddClick}
          className="btn-primary w-full min-h-[46px] px-4 py-2.5 flex items-center justify-center gap-2 text-sm font-medium mb-6"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Add Transaction
        </button>

        <nav className="space-y-1.5" aria-label="Sidebar navigation">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-[14px] text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-accent/15 text-accent border border-accent/25'
                    : 'text-ink-darkMuted dark:text-ink-muted hover:bg-black/5 dark:hover:bg-white/[0.05] hover:text-ink-dark dark:hover:text-ink-light'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-5 border-t border-black/[0.06] dark:border-white/[0.06]">
        <p className="text-sm font-medium truncate text-ink-dark dark:text-ink-light">
          {displayName || 'Personal Account'}
        </p>
        <p className="text-xs truncate text-ink-darkMuted dark:text-ink-muted">{email}</p>
      </div>
    </aside>
  );
}