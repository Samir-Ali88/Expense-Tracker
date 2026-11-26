import { CURRENCIES } from './appConfig';

export function getCurrencySymbol(currencyCode = 'USD') {
  const found = CURRENCIES.find((c) => c.code === currencyCode);
  return found ? found.symbol : '$';
}

export function formatMoney(amount, currencyCode = 'USD', options = {}) {
  const num = Number(amount) || 0;
  const { showSign = false, compact = false } = options;
  const symbol = getCurrencySymbol(currencyCode);
  const abs = Math.abs(num);

  let formatted;
  if (compact && abs >= 1000) {
    formatted = new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(abs);
  } else {
    formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: currencyCode === 'JPY' ? 0 : 2,
      maximumFractionDigits: currencyCode === 'JPY' ? 0 : 2,
    }).format(abs);
  }

  if (num < 0) return `-${symbol}${formatted}`;
  if (showSign && num > 0) return `+${symbol}${formatted}`;
  return `${symbol}${formatted}`;
}

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDayHeading(isoDate) {
  if (!isoDate) return 'Unknown Date';
  const today = getTodayISO();
  const yest = new Date();
  yest.setDate(yest.getDate() - 1);
  const yesterday = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
  if (isoDate === today) return 'Today';
  if (isoDate === yesterday) return 'Yesterday';

  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(year, (month || 1) - 1, day || 1);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: year !== new Date().getFullYear() ? 'numeric' : undefined,
  });
}
