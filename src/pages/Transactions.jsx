import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Filter, Search, X } from 'lucide-react';
import TransactionItem from '../components/TransactionItem';
import EmptyState from '../components/EmptyState';
import { ListSkeleton } from '../components/Skeletons';
import { DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES } from '../utils/categories';
import { formatDayHeading, formatMoney, getTodayISO } from '../utils/formatters';

export default function Transactions() {
  const { transactions, txLoading, profile, customCategories, openAddModal, openEditModal } = useOutletContext();
  const currency = profile.currency || 'USD';

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [datePreset, setDatePreset] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const allCategories = useMemo(
    () => Array.from(new Set([...DEFAULT_EXPENSE_CATEGORIES, ...DEFAULT_INCOME_CATEGORIES, ...customCategories.map((c) => c.name)])),
    [customCategories]
  );

  const filtered = useMemo(() => {
    const today = getTodayISO();
    const now = new Date();
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 6);
    const weekAgoISO = `${weekAgo.getFullYear()}-${String(weekAgo.getMonth() + 1).padStart(2, '0')}-${String(weekAgo.getDate()).padStart(2, '0')}`;
    const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const q = searchQuery.trim().toLowerCase();

    return transactions.filter((tx) => {
      if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
      if (categoryFilter !== 'all' && tx.category !== categoryFilter) return false;
      if (datePreset === 'today' && tx.date !== today) return false;
      if (datePreset === '7days' && (tx.date < weekAgoISO || tx.date > today)) return false;
      if (datePreset === 'month' && !(tx.date || '').startsWith(monthPrefix)) return false;
      if (datePreset === 'custom') {
        if (startDate && tx.date < startDate) return false;
        if (endDate && tx.date > endDate) return false;
      }
      if (q && !`${tx.category || ''} ${tx.note || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [transactions, searchQuery, typeFilter, categoryFilter, datePreset, startDate, endDate]);

  const groupedByDay = useMemo(() => {
    const groups = [];
    const map = new Map();
    for (const tx of filtered) {
      const key = tx.date || 'Unknown';
      if (!map.has(key)) {
        const group = { date: key, items: [], net: 0 };
        map.set(key, group);
        groups.push(group);
      }
      const group = map.get(key);
      group.items.push(tx);
      const amt = Number(tx.amount) || 0;
      group.net += tx.type === 'income' ? amt : -amt;
    }
    return groups;
  }, [filtered]);

  const hasActiveFilters = typeFilter !== 'all' || categoryFilter !== 'all' || datePreset !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setDatePreset('all');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">Transactions</h1>
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted mt-0.5">
            {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'} shown
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[14px] text-xs font-medium min-h-[42px] border transition-all ${
            showFilters || hasActiveFilters ? 'bg-accent/15 border-accent/35 text-accent' : 'glass-card text-ink-darkMuted dark:text-ink-muted'
          }`}
        >
          <Filter className="w-3.5 h-3.5" />
          Filters
        </button>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-ink-darkMuted dark:text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          placeholder="Search by note or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field pl-11"
        />
      </div>

      {showFilters && (
        <div className="glass-card p-4 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] text-ink-darkMuted dark:text-ink-muted mb-1">Type</label>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input-field">
                <option value="all">All types</option>
                <option value="expense">Expenses only</option>
                <option value="income">Income only</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-ink-darkMuted dark:text-ink-muted mb-1">Category</label>
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="input-field">
                <option value="all">All categories</option>
                {allCategories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-ink-darkMuted dark:text-ink-muted mb-1">Date Range</label>
              <select value={datePreset} onChange={(e) => setDatePreset(e.target.value)} className="input-field">
                <option value="all">All time</option>
                <option value="today">Today</option>
                <option value="7days">Last 7 days</option>
                <option value="month">This month</option>
                <option value="custom">Custom range</option>
              </select>
            </div>
          </div>

          {datePreset === 'custom' && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] text-ink-darkMuted dark:text-ink-muted mb-1">From</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-[11px] text-ink-darkMuted dark:text-ink-muted mb-1">To</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="input-field" />
              </div>
            </div>
          )}

          {hasActiveFilters && (
            <div className="flex justify-end">
              <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1 text-xs text-accent hover:underline">
                <X className="w-3.5 h-3.5" /> Clear all filters
              </button>
            </div>
          )}
        </div>
      )}

      {txLoading ? (
        <ListSkeleton count={6} />
      ) : groupedByDay.length === 0 ? (
        <EmptyState
          icon={Search}
          title={hasActiveFilters ? 'No matching transactions' : 'No transactions yet'}
          description={hasActiveFilters ? 'Try adjusting your search or filter criteria.' : 'Record your daily expenses and income to see them neatly organized by day.'}
          actionLabel={hasActiveFilters ? 'Reset Filters' : 'Add Transaction'}
          onAction={hasActiveFilters ? resetFilters : openAddModal}
        />
      ) : (
        <div className="space-y-6">
          {groupedByDay.map((group) => (
            <section key={group.date} className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-darkMuted dark:text-ink-muted">
                  {formatDayHeading(group.date)}
                </h2>
                <span className={`text-xs font-medium ${group.net >= 0 ? 'text-status-good' : 'text-ink-darkMuted dark:text-ink-muted'}`}>
                  {formatMoney(group.net, currency, { showSign: true })}
                </span>
              </div>
              <div className="space-y-2.5">
                {group.items.map((tx) => (
                  <TransactionItem key={tx.id} transaction={tx} currency={currency} onSelect={openEditModal} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
