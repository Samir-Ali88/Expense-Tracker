import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Download, Info, LogOut, Moon, Plus, SlidersHorizontal, Sun, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { addCustomCategory, deleteCustomCategory, saveUserProfile } from '../services/userService';
import { CURRENCIES } from '../utils/appConfig';
import { exportTransactionsToCSV } from '../utils/csvExport';

export default function Profile() {
  const { user, logout, updateName } = useAuth();
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();
  const { transactions, profile, customCategories, openGoalsModal } = useOutletContext();

  const [displayName, setDisplayName] = useState(profile.displayName || user?.displayName || '');
  const [newCatName, setNewCatName] = useState('');
  const [newCatType, setNewCatType] = useState('expense');

  useEffect(() => {
    setDisplayName(profile.displayName || user?.displayName || '');
  }, [profile.displayName, user?.displayName]);

  const handleSaveName = async (e) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    await updateName(displayName);
    showToast('Profile name updated', 'success');
  };

  const handleCurrencyChange = (nextCurrency) => {
    if (!user?.uid) return;
    saveUserProfile(user.uid, { currency: nextCurrency });
    showToast(`Currency changed to ${nextCurrency}`, 'success');
  };

  const handleThemeToggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (user?.uid) saveUserProfile(user.uid, { theme: next });
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!user?.uid || !newCatName.trim()) return;
    addCustomCategory(user.uid, newCatName, newCatType);
    setNewCatName('');
    showToast('Custom category added', 'success');
  };

  const handleDeleteCategory = (id) => {
    if (!user?.uid) return;
    deleteCustomCategory(user.uid, id);
    showToast('Category removed', 'info');
  };

  const handleExportCSV = () => {
    if (transactions.length === 0) return showToast('No transactions to export yet', 'info');
    exportTransactionsToCSV(transactions, profile.currency || 'USD');
    showToast('CSV exported', 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">Settings & Profile</h1>
        <p className="text-xs text-ink-darkMuted dark:text-ink-muted mt-0.5">{user?.email}</p>
      </div>

      <section className="glass-card p-5 space-y-4">
        <h2 className="font-serif text-lg font-semibold text-ink-dark dark:text-ink-light">Profile</h2>
        <form onSubmit={handleSaveName} className="flex flex-col sm:flex-row gap-3">
          <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your display name" className="input-field flex-1" />
          <button type="submit" className="btn-primary px-5 min-h-[46px] text-sm font-medium shrink-0">Save Name</button>
        </form>
      </section>

      <section className="glass-card p-5 space-y-5">
        <h2 className="font-serif text-lg font-semibold text-ink-dark dark:text-ink-light">Preferences</h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-ink-dark dark:text-ink-light">Currency</p>
            <p className="text-xs text-ink-darkMuted dark:text-ink-muted">Used across dashboard, charts, and CSV export</p>
          </div>
          <select value={profile.currency || 'USD'} onChange={(e) => handleCurrencyChange(e.target.value)} className="input-field sm:w-56">
            {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
          </select>
        </div>

        <div className="h-px bg-black/[0.06] dark:bg-white/[0.08]" />

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-ink-dark dark:text-ink-light">Appearance</p>
            <p className="text-xs text-ink-darkMuted dark:text-ink-muted">
              {theme === 'dark' ? 'Navy & Black dark theme' : 'Cool-white light theme'}
            </p>
          </div>
          <button type="button" onClick={handleThemeToggle} className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-[14px] border border-black/10 dark:border-white/12 bg-black/[0.03] dark:bg-white/[0.05] text-sm font-medium text-ink-dark dark:text-ink-light">
            {theme === 'dark' ? <><Sun className="w-4 h-4 text-accent" /> Light Mode</> : <><Moon className="w-4 h-4 text-accent" /> Dark Mode</>}
          </button>
        </div>

        <div className="h-px bg-black/[0.06] dark:bg-white/[0.08]" />

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-ink-dark dark:text-ink-light">Spending & Savings Goals</p>
            <p className="text-xs text-ink-darkMuted dark:text-ink-muted">Configure weekly, monthly, and savings targets</p>
          </div>
          <button type="button" onClick={openGoalsModal} className="inline-flex items-center gap-1.5 px-4 min-h-[44px] rounded-[14px] bg-accent/12 text-accent border border-accent/25 text-sm font-medium">
            <SlidersHorizontal className="w-4 h-4" /> Configure
          </button>
        </div>
      </section>

      <section className="glass-card p-5 space-y-4">
        <div>
          <h2 className="font-serif text-lg font-semibold text-ink-dark dark:text-ink-light">Custom Categories</h2>
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">
            Defaults (Food, Transport, Bills, Shopping, Health, Education, Other) are always available.
          </p>
        </div>
        <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-2.5">
          <input type="text" maxLength={28} placeholder="e.g., Subscriptions, Coffee, Gym" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} className="input-field flex-1" />
          <select value={newCatType} onChange={(e) => setNewCatType(e.target.value)} className="input-field sm:w-36">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button type="submit" className="btn-primary px-4 min-h-[46px] text-sm font-medium inline-flex items-center justify-center gap-1.5 shrink-0">
            <Plus className="w-4 h-4" /> Add
          </button>
        </form>

        {customCategories.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {customCategories.map((cat) => (
              <span key={cat.id} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10 text-ink-dark dark:text-ink-light">
                {cat.name}
                <span className="text-[10px] uppercase text-ink-darkMuted dark:text-ink-muted">({cat.type || 'expense'})</span>
                <button type="button" onClick={() => handleDeleteCategory(cat.id)} aria-label={`Delete ${cat.name}`} className="text-ink-darkMuted hover:text-status-danger">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="glass-card p-5 space-y-3">
        <button type="button" onClick={handleExportCSV} className="w-full min-h-[48px] px-4 rounded-[14px] border border-black/10 dark:border-white/12 bg-black/[0.03] dark:bg-white/[0.04] hover:border-accent/40 flex items-center justify-between text-sm font-medium text-ink-dark dark:text-ink-light transition-all">
          <span className="inline-flex items-center gap-2.5"><Download className="w-4 h-4 text-accent" /> Export Transactions to CSV</span>
          <span className="text-xs text-ink-darkMuted dark:text-ink-muted">{transactions.length} rows</span>
        </button>

        <Link to="/about" className="w-full min-h-[48px] px-4 rounded-[14px] border border-black/10 dark:border-white/12 bg-black/[0.03] dark:bg-white/[0.04] hover:border-accent/40 flex items-center justify-between text-sm font-medium text-ink-dark dark:text-ink-light transition-all">
          <span className="inline-flex items-center gap-2.5"><Info className="w-4 h-4 text-accent" /> About this App</span>
        </Link>

        <button type="button" onClick={logout} className="w-full min-h-[48px] px-4 rounded-[14px] border border-status-danger/30 bg-status-danger/10 hover:bg-status-danger/15 flex items-center justify-center gap-2 text-sm font-semibold text-status-danger transition-all">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </section>
    </div>
  );
}
