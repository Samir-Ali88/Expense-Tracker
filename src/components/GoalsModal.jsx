import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { getCurrencySymbol } from '../utils/formatters';

export default function GoalsModal({ isOpen, onClose, goals, currency = 'USD', onSave }) {
  const [weekly, setWeekly] = useState('');
  const [monthly, setMonthly] = useState('');
  const [savings, setSavings] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setWeekly(goals?.weeklySpendingGoal ? String(goals.weeklySpendingGoal) : '');
    setMonthly(goals?.monthlySpendingGoal ? String(goals.monthlySpendingGoal) : '');
    setSavings(goals?.savingsGoal ? String(goals.savingsGoal) : '');
  }, [isOpen, goals]);

  if (!isOpen) return null;
  const symbol = getCurrencySymbol(currency);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      weeklySpendingGoal: Math.max(0, parseFloat(weekly) || 0),
      monthlySpendingGoal: Math.max(0, parseFloat(monthly) || 0),
      savingsGoal: Math.max(0, parseFloat(savings) || 0),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="goals-modal-title"
    >
      <div className="w-full sm:max-w-md rounded-t-[24px] sm:rounded-[22px] bg-[#F4F7FF] dark:bg-[#0A1128] border border-black/10 dark:border-white/10 p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h2 id="goals-modal-title" className="font-serif text-xl font-semibold text-ink-dark dark:text-ink-light">
            Spending & Savings Goals
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-ink-darkMuted dark:text-ink-muted hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Weekly Spending Limit ({symbol})
            </label>
            <input
              type="text"
              inputMode="decimal"
              placeholder="e.g., 200"
              value={weekly}
              onChange={(e) => setWeekly(e.target.value.replace(/[^0-9.]/g, ''))}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Monthly Spending Limit ({symbol})
            </label>
            <input
              type="text"
              inputMode="decimal"
              placeholder="e.g., 1200"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value.replace(/[^0-9.]/g, ''))}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Savings Goal Target ({symbol}, optional)
            </label>
            <input
              type="text"
              inputMode="decimal"
              placeholder="e.g., 5000"
              value={savings}
              onChange={(e) => setSavings(e.target.value.replace(/[^0-9.]/g, ''))}
              className="input-field"
            />
            <p className="text-[11px] text-ink-darkMuted dark:text-ink-muted mt-1">
              Tracked against your total saved balance. Leave 0 to hide.
            </p>
          </div>

          <button type="submit" className="btn-primary w-full min-h-[48px] text-sm font-semibold mt-2">
            Save Goals
          </button>
        </form>
      </div>
    </div>
  );
}
