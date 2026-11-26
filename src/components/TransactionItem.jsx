import { CloudOff } from 'lucide-react';
import { formatMoney } from '../utils/formatters';

export default function TransactionItem({ transaction, currency, onSelect }) {
  const isIncome = transaction.type === 'income';
  const initial = (transaction.category || 'O').charAt(0).toUpperCase();

  return (
    <button
      type="button"
      onClick={() => onSelect?.(transaction)}
      className="w-full text-left glass-card p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:border-accent/35 active:scale-[0.995] transition-all"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${
            isIncome
              ? 'bg-status-good/12 text-status-good border border-status-good/20'
              : 'bg-accent/12 text-accent border border-accent/20'
          }`}
        >
          {initial}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-ink-dark dark:text-ink-light truncate">
              {transaction.category || 'Other'}
            </p>
            {transaction.hasPendingWrites && (
              <span
                title="Saved locally, waiting for connection to sync"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-status-warning/15 text-status-warning border border-status-warning/30 shrink-0"
              >
                <CloudOff className="w-2.5 h-2.5" />
                Not synced
              </span>
            )}
          </div>
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted truncate mt-0.5">
            {transaction.note || (isIncome ? 'Income entry' : 'Expense entry')}
          </p>
        </div>
      </div>

      <div className="text-right shrink-0">
        <p
          className={`text-sm sm:text-base font-semibold ${
            isIncome ? 'text-status-good' : 'text-ink-dark dark:text-ink-light'
          }`}
        >
          {isIncome ? '+' : '-'}
          {formatMoney(transaction.amount, currency)}
        </p>
      </div>
    </button>
  );
}
