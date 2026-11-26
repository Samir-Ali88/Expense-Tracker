import { useEffect, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { getCategoriesForType } from '../utils/categories';
import { getCurrencySymbol, getTodayISO } from '../utils/formatters';

export default function TransactionModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  editingTransaction,
  customCategories = [],
  currency = 'USD',
}) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(getTodayISO());
  const [note, setNote] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState('');

  const categories = getCategoriesForType(type, customCategories);

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    setConfirmDelete(false);
    if (editingTransaction) {
      setType(editingTransaction.type || 'expense');
      setAmount(String(editingTransaction.amount ?? ''));
      setCategory(editingTransaction.category || 'Other');
      setDate(editingTransaction.date || getTodayISO());
      setNote(editingTransaction.note || '');
    } else {
      setType('expense');
      setAmount('');
      setCategory('Food');
      setDate(getTodayISO());
      setNote('');
    }
  }, [isOpen, editingTransaction]);

  useEffect(() => {
    const valid = getCategoriesForType(type, customCategories);
    if (!valid.includes(category)) setCategory(valid[0] || 'Other');
  }, [type, customCategories]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsed = parseFloat(amount.replace(',', '.'));
    if (Number.isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid amount greater than 0.');
      return;
    }
    if (!date) {
      setError('Please select a date.');
      return;
    }
    onSave({ id: editingTransaction?.id, type, amount: parsed, category, date, note });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tx-modal-title"
    >
      <div className="w-full sm:max-w-md rounded-t-[24px] sm:rounded-[22px] bg-[#F4F7FF] dark:bg-[#0A1128] border border-black/10 dark:border-white/10 p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 id="tx-modal-title" className="font-serif text-xl font-semibold text-ink-dark dark:text-ink-light">
            {editingTransaction ? 'Edit Transaction' : 'New Transaction'}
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
          <div className="grid grid-cols-2 gap-2 p-1 rounded-[16px] bg-black/[0.05] dark:bg-white/[0.06]">
            {['expense', 'income'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setType(option)}
                className={`min-h-[42px] rounded-[12px] text-sm font-medium capitalize transition-all ${
                  type === option
                    ? 'btn-primary'
                    : 'text-ink-darkMuted dark:text-ink-muted hover:text-ink-dark dark:hover:text-ink-light'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Amount ({getCurrencySymbol(currency)})
            </label>
            <input
              type="text"
              inputMode="decimal"
              autoFocus
              placeholder="0.00"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value.replace(/[^0-9.,]/g, ''));
                setError('');
              }}
              className="input-field text-2xl font-semibold tracking-tight py-3"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium min-h-[38px] border transition-all ${
                    category === cat
                      ? 'bg-accent/18 border-accent text-accent'
                      : 'bg-black/[0.03] dark:bg-white/[0.04] border-black/10 dark:border-white/10 text-ink-darkMuted dark:text-ink-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Date
            </label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-field" />
          </div>

          <div>
            <label className="block text-xs font-medium text-ink-darkMuted dark:text-ink-muted mb-1.5">
              Note (optional)
            </label>
            <input
              type="text"
              maxLength={120}
              placeholder="Coffee, groceries, rent..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="input-field"
            />
          </div>

          {error && <p className="text-xs text-status-danger font-medium" role="alert">{error}</p>}

          <div className="pt-2 flex items-center gap-3">
            {editingTransaction && (
              <button
                type="button"
                onClick={() => {
                  if (!confirmDelete) return setConfirmDelete(true);
                  onDelete(editingTransaction.id);
                  onClose();
                }}
                className={`min-h-[48px] px-4 rounded-[14px] text-sm font-medium border flex items-center justify-center gap-1.5 transition-all ${
                  confirmDelete
                    ? 'bg-status-danger text-white border-status-danger'
                    : 'bg-status-danger/10 text-status-danger border-status-danger/30'
                }`}
              >
                <Trash2 className="w-4 h-4" />
                {confirmDelete ? 'Confirm' : 'Delete'}
              </button>
            )}
            <button type="submit" className="btn-primary flex-1 min-h-[48px] text-sm font-semibold">
              {editingTransaction ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
