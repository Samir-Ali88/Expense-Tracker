import { getTodayISO } from './formatters';

export const SPEND_COLORS = [
  '#c8f93c', // Lime
  '#c4b5fd', // Lavender
  '#ff7a6b', // Coral
  '#fde047', // Yellow
  '#38bdf8', // Sky
  '#34d399', // Mint
  '#f472b6', // Rose
  '#fb923c', // Tangerine
  '#a78bfa', // Violet
  '#2dd4bf', // Teal
];

function hashString(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function getDistinctSpendColor(label = '', index = 0) {
  const baseIndex = (hashString(String(label)) + index) % SPEND_COLORS.length;
  return SPEND_COLORS[baseIndex];
}

function toLocalISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeDashboardMetrics(transactions = [], goals = {}) {
  const now = new Date();
  const todayISO = getTodayISO();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDayOfMonth = now.getDate();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const remainingDaysInMonth = Math.max(1, daysInMonth - currentDayOfMonth + 1);

  // Start of current week (Monday)
  const weekStart = new Date(now);
  const dayOfWeek = weekStart.getDay();
  const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  weekStart.setDate(now.getDate() - diffToMonday);
  const weekStartISO = toLocalISODate(weekStart);
  const monthPrefix = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;

  let totalIncome = 0;
  let totalExpense = 0;
  let spentToday = 0;
  let spentThisWeek = 0;
  let spentThisMonth = 0;
  let incomeThisMonth = 0;

  for (const tx of transactions) {
    const amount = Number(tx.amount) || 0;
    const date = tx.date || '';
    if (tx.type === 'income') {
      totalIncome += amount;
      if (date.startsWith(monthPrefix)) incomeThisMonth += amount;
    } else {
      totalExpense += amount;
      if (date === todayISO) spentToday += amount;
      if (date >= weekStartISO && date <= todayISO) spentThisWeek += amount;
      if (date.startsWith(monthPrefix)) spentThisMonth += amount;
    }
  }

  const totalBalance = totalIncome - totalExpense;
  const remainingThisMonth = incomeThisMonth - spentThisMonth;
  const dailyAverageSpend = spentThisMonth / Math.max(1, currentDayOfMonth);

  const monthlyGoal = Number(goals?.monthlySpendingGoal) || 0;
  let safePool = 0;
  let safeBasis = 'income';
  if (monthlyGoal > 0) {
    safePool = Math.max(0, monthlyGoal - spentThisMonth);
    safeBasis = 'goal';
  } else {
    safePool = Math.max(0, remainingThisMonth);
    safeBasis = 'income';
  }
  const safeToSpendPerDay = safePool / remainingDaysInMonth;

  return {
    totalBalance,
    totalIncome,
    totalExpense,
    spentToday,
    spentThisWeek,
    spentThisMonth,
    incomeThisMonth,
    remainingThisMonth,
    dailyAverageSpend,
    safeToSpendPerDay,
    safeBasis,
    remainingDaysInMonth,
  };
}

export function computeCategoryBreakdown(transactions = [], monthOnly = true) {
  const now = new Date();
  const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const map = {};
  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    if (monthOnly && !(tx.date || '').startsWith(monthPrefix)) continue;
    const cat = tx.category || 'Other';
    map[cat] = (map[cat] || 0) + (Number(tx.amount) || 0);
  }
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: Number(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value)
    .map((item, idx) => ({
      ...item,
      color: getDistinctSpendColor(item.name, idx),
    }));
}

export function computeMonthlySeries(transactions = [], monthsCount = 6) {
  const now = new Date();
  const months = [];
  for (let i = monthsCount - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { month: 'short' });
    months.push({ key, label, income: 0, expense: 0 });
  }
  const indexByKey = Object.fromEntries(months.map((m, idx) => [m.key, idx]));
  for (const tx of transactions) {
    const idx = indexByKey[(tx.date || '').slice(0, 7)];
    if (idx === undefined) continue;
    const amt = Number(tx.amount) || 0;
    if (tx.type === 'income') months[idx].income += amt;
    else months[idx].expense += amt;
  }
  return months.map((m) => ({
    ...m,
    income: Number(m.income.toFixed(2)),
    expense: Number(m.expense.toFixed(2)),
  }));
}

export function computeLast7DaysSeries(transactions = []) {
  const now = new Date();
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push({ key: toLocalISODate(d), label: d.toLocaleDateString('en-US', { weekday: 'short' }), spent: 0 });
  }
  const indexByKey = Object.fromEntries(days.map((d, idx) => [d.key, idx]));
  for (const tx of transactions) {
    if (tx.type !== 'expense') continue;
    const idx = indexByKey[tx.date];
    if (idx !== undefined) days[idx].spent += Number(tx.amount) || 0;
  }
  return days.map((d) => ({ ...d, spent: Number(d.spent.toFixed(2)) }));
}

export function getGoalStatus(current, target, isSavings = false) {
  if (!target || target <= 0) {
    return { percent: 0, color: '#5B8CFF', label: 'Not set', tone: 'neutral' };
  }
  const rawPercent = (current / target) * 100;
  const clamped = Math.min(100, Math.max(0, rawPercent));
  if (isSavings) {
    if (rawPercent >= 100) return { percent: 100, rawPercent, color: '#34D399', label: 'Goal reached', tone: 'good' };
    return { percent: clamped, rawPercent, color: '#5B8CFF', label: `${Math.round(rawPercent)}% saved`, tone: 'accent' };
  }
  if (rawPercent >= 100) return { percent: 100, rawPercent, color: '#F87171', label: 'Exceeded', tone: 'danger' };
  if (rawPercent >= 80) return { percent: clamped, rawPercent, color: '#FBBF24', label: 'Near limit', tone: 'warning' };
  return { percent: clamped, rawPercent, color: '#34D399', label: 'On track', tone: 'good' };
}