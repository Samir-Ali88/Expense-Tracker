import { NavLink } from 'react-router-dom';
import { Home, Info, ListOrdered, PieChart, Plus, User } from 'lucide-react';

export default function BottomNav({ onAddClick }) {
  const navItems = [
    { to: '/', label: 'Home', icon: Home, end: true },
    { to: '/transactions', label: 'Transactions', icon: ListOrdered },
    { to: '/reports', label: 'Reports', icon: PieChart },
    { to: '/profile', label: 'Profile', icon: User },
    { to: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-black/[0.08] dark:border-white/[0.08] safe-bottom"
    >
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.slice(0, 2).map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-2 py-1 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-ink-dark dark:text-white'
                  : 'text-ink-darkMuted dark:text-white/60 hover:text-ink-dark dark:hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-white/75'}`} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}

        <button
          type="button"
          onClick={onAddClick}
          aria-label="Add Transaction"
          className="btn-primary w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
        </button>

        {navItems.slice(2, 4).map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 px-2 py-1 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'text-ink-dark dark:text-white'
                  : 'text-ink-darkMuted dark:text-white/60 hover:text-ink-dark dark:hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-white/75'}`} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}