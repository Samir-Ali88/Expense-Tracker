import { formatMoney } from '../utils/formatters';
import { getGoalStatus } from '../utils/analytics';

export default function GoalCard({ title, current, target, currency, isSavings = false }) {
  const status = getGoalStatus(current, target, isSavings);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-medium text-ink-dark dark:text-ink-light">{title}</span>
        {target > 0 ? (
          <span className="text-xs font-medium" style={{ color: status.color }}>
            {status.label}
          </span>
        ) : (
          <span className="text-xs text-ink-darkMuted dark:text-ink-muted">Not set</span>
        )}
      </div>

      <div className="h-2.5 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.08] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${target > 0 ? status.percent : 0}%`, backgroundColor: status.color }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-ink-darkMuted dark:text-ink-muted">
        <span>{formatMoney(Math.max(0, current), currency)}</span>
        <span>{target > 0 ? `of ${formatMoney(target, currency)}` : 'Tap Edit to set target'}</span>
      </div>
    </div>
  );
}
