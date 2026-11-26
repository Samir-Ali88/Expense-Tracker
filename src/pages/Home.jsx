import { useMemo } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, SlidersHorizontal, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BalanceCard from '../components/BalanceCard';
import GoalCard from '../components/GoalCard';
import TransactionItem from '../components/TransactionItem';
import EmptyState from '../components/EmptyState';
import { DashboardSkeleton } from '../components/Skeletons';
import { computeDashboardMetrics } from '../utils/analytics';
import { formatMoney } from '../utils/formatters';

export default function Home() {
  const { user } = useAuth();
  const {
    transactions,
    txLoading,
    profile,
    profileLoading,
    openAddModal,
    openEditModal,
    openGoalsModal,
  } = useOutletContext();

  const currency = profile.currency || 'USD';
  const displayName = profile.displayName || user?.displayName || user?.email?.split('@')[0] || 'there';

  const metrics = useMemo(
    () => computeDashboardMetrics(transactions, profile.goals),
    [transactions, profile.goals]
  );

  const recentTransactions = useMemo(() => transactions.slice(0, 5), [transactions]);

  if (txLoading && profileLoading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5 text-ink-dark dark:text-ink-light">
            Hello, {displayName.split(' ')[0]}
          </h1>
        </div>
      </div>

      <BalanceCard
        totalBalance={metrics.totalBalance}
        incomeThisMonth={metrics.incomeThisMonth}
        spentThisMonth={metrics.spentThisMonth}
        currency={currency}
      />

      <section aria-label="Monthly summary metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="glass-card p-4">
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">Spent Today</p>
          <p className="font-serif text-xl sm:text-2xl font-semibold mt-1.5 text-ink-dark dark:text-ink-light">
            {formatMoney(metrics.spentToday, currency)}
          </p>
        </div>

        <div className="glass-card p-4">
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">Remaining Month</p>
          <p className={`font-serif text-xl sm:text-2xl font-semibold mt-1.5 ${metrics.remainingThisMonth < 0 ? 'text-status-danger' : 'text-status-good'}`}>
            {formatMoney(metrics.remainingThisMonth, currency)}
          </p>
        </div>

        <div className="glass-card p-4">
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">Daily Avg Spend</p>
          <p className="font-serif text-xl sm:text-2xl font-semibold mt-1.5 text-ink-dark dark:text-ink-light">
            {formatMoney(metrics.dailyAverageSpend, currency)}
          </p>
          <p className="text-[11px] text-ink-darkMuted dark:text-ink-muted mt-0.5">This month</p>
        </div>

        <div className="glass-card p-4">
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">Safe to Spend / Day</p>
          <p className="font-serif text-xl sm:text-2xl font-semibold mt-1.5 text-accent">
            {formatMoney(metrics.safeToSpendPerDay, currency)}
          </p>
          <p className="text-[11px] text-ink-darkMuted dark:text-ink-muted mt-0.5">
            {metrics.remainingDaysInMonth}d left ({metrics.safeBasis === 'goal' ? 'by goal' : 'by income'})
          </p>
        </div>
      </section>

      <section className="glass-card p-5 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-semibold text-ink-dark dark:text-ink-light">
              Spending & Savings Goals
            </h2>
            <p className="text-xs text-ink-darkMuted dark:text-ink-muted">
              Green safe · Amber 80%+ · Red exceeded
            </p>
          </div>
          <button
            type="button"
            onClick={openGoalsModal}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-accent/12 text-accent border border-accent/25 hover:bg-accent/20 min-h-[38px]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Edit Goals
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <GoalCard title="Weekly Spending Goal" current={metrics.spentThisWeek} target={profile.goals?.weeklySpendingGoal || 0} currency={currency} />
          <GoalCard title="Monthly Spending Goal" current={metrics.spentThisMonth} target={profile.goals?.monthlySpendingGoal || 0} currency={currency} />
        </div>

        {(profile.goals?.savingsGoal || 0) > 0 && (
          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
            <GoalCard title="Savings Goal" current={Math.max(0, metrics.totalBalance)} target={profile.goals.savingsGoal} currency={currency} isSavings />
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-ink-dark dark:text-ink-light">Recent Activity</h2>
          {transactions.length > 0 && (
            <Link to="/transactions" className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {recentTransactions.length === 0 ? (
          <EmptyState
            icon={Wallet}
            title="No transactions yet"
            description="Tap the Add button to record your first expense or income. Everything syncs privately to your account."
            actionLabel="Add First Transaction"
            onAction={openAddModal}
          />
        ) : (
          <div className="space-y-2.5">
            {recentTransactions.map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} currency={currency} onSelect={openEditModal} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
