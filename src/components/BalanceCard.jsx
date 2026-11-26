import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { formatMoney } from '../utils/formatters';

function renderFormattedAmount(value, currency) {
  const formatted = formatMoney(value, currency);
  const dotIndex = formatted.lastIndexOf('.');

  if (dotIndex === -1) {
    return formatted;
  }

  const wholePart = formatted.slice(0, dotIndex);
  const centsPart = formatted.slice(dotIndex);

  return (
    <>
      {wholePart}
      <span className="money-cents">{centsPart}</span>
    </>
  );
}

export default function BalanceCard({ totalBalance, incomeThisMonth, spentThisMonth, currency }) {
  return (
    <section className="glass-card p-6 relative overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-ink-darkMuted dark:text-ink-muted font-medium">
            Total Balance / Saved
          </p>
          <h2 className="num-pro text-3xl sm:text-4xl font-semibold mt-2 tracking-tight text-ink-dark dark:text-ink-light">
            {renderFormattedAmount(totalBalance, currency)}
          </h2>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-accent/12 text-accent border border-accent/20">
          {currency}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.08]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-status-good/12 text-status-good flex items-center justify-center shrink-0">
            <ArrowDownLeft className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-ink-darkMuted dark:text-ink-muted">Income (Month)</p>
            <p className="num-pro text-sm sm:text-base font-semibold text-status-good truncate">
              {renderFormattedAmount(incomeThisMonth, currency)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-status-danger/12 text-status-danger flex items-center justify-center shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-ink-darkMuted dark:text-ink-muted">Spent (Month)</p>
            <p className="num-pro text-sm sm:text-base font-semibold text-ink-dark dark:text-ink-light truncate">
              {renderFormattedAmount(spentThisMonth, currency)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}