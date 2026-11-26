import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SoloLogo from './SoloLogo';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="md:hidden sticky top-0 z-30 border-b border-black/[0.06] dark:border-white/[0.08] bg-white/75 dark:bg-[#0a0a0f]/90 backdrop-blur-xl">
      <div className="flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
          <SoloLogo size={32} showGlow={false} />
          <span className="text-base font-bold tracking-tight text-ink-dark dark:text-ink-light group-hover:opacity-90 transition-opacity">
            Expense Tracker
          </span>
        </Link>

        {toggleTheme && (
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-black/10 dark:border-white/10 text-ink-dark dark:text-ink-light hover:bg-black/5 dark:hover:bg-white/[0.06] transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        )}
      </div>
    </header>
  );
}