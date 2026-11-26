import { Link } from 'react-router-dom';
import { CloudOff, RefreshCw, Wifi } from 'lucide-react';
import { APP_CONFIG } from '../utils/appConfig';

export default function Header({ isOnline, hasPendingSync }) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[#F4F7FF]/75 dark:bg-[#0a0a0f]/80 border-b border-black/5 dark:border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2.5 md:hidden group focus:outline-none"
        >
          <div className="w-8 h-8 rounded-xl btn-primary flex items-center justify-center font-bold text-sm tracking-wider">
            S
          </div>
          <span className="text-lg font-bold tracking-[0.14em] text-ink-dark dark:text-ink-light group-hover:opacity-90 transition-opacity">
            SOLO
          </span>
        </Link>

        <div className="hidden md:block">
          <p className="text-xs uppercase tracking-[0.18em] text-ink-darkMuted dark:text-ink-muted">
            {APP_CONFIG.tagline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!isOnline ? (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-status-warning/15 text-status-warning border border-status-warning/30"
              aria-live="polite"
            >
              <CloudOff className="w-3.5 h-3.5" />
              Offline
            </span>
          ) : hasPendingSync ? (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-accent/15 text-accent border border-accent/30"
              aria-live="polite"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Syncing
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-status-good/10 text-status-good border border-status-good/25"
              aria-live="polite"
            >
              <Wifi className="w-3.5 h-3.5" />
              Online
            </span>
          )}
        </div>
      </div>
    </header>
  );
}