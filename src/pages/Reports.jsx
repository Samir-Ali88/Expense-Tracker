import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Bar, BarChart, CartesianGrid, Cell, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import EmptyState from '../components/EmptyState';
import { computeCategoryBreakdown, computeLast7DaysSeries, computeMonthlySeries } from '../utils/analytics';
import { formatMoney } from '../utils/formatters';

const SPEND_COLORS = [
  '#c8f93c', // Lime green
  '#c4b5fd', // Lavender
  '#ff7a6b', // Coral
  '#fde047', // Warm yellow
  '#38bdf8', // Sky blue
  '#34d399', // Mint green
  '#f472b6', // Rose pink
  '#fb923c', // Tangerine
  '#a78bfa', // Soft violet
  '#2dd4bf', // Teal
];

function hashLabel(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function getSliceColor(name, index) {
  return SPEND_COLORS[(hashLabel(name) + index) % SPEND_COLORS.length];
}

export default function Reports() {
  const { transactions, profile, openAddModal } = useOutletContext();
  const { theme } = useTheme();
  const currency = profile.currency || 'USD';
  const [pieScope, setPieScope] = useState('month');

  const categoryData = useMemo(() => {
    const raw = computeCategoryBreakdown(transactions, pieScope === 'month');
    return raw.map((item, idx) => ({
      ...item,
      color: item.color || getSliceColor(item.name, idx),
    }));
  }, [transactions, pieScope]);

  const monthlyData = useMemo(() => computeMonthlySeries(transactions, 6), [transactions]);
  const last7DaysData = useMemo(() => computeLast7DaysSeries(transactions), [transactions]);
  const totalCategorySpend = useMemo(
    () => categoryData.reduce((sum, item) => sum + item.value, 0),
    [categoryData]
  );

  const axisColor = theme === 'dark' ? '#8A9BBF' : '#4B5E82';
  const gridColor = theme === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(15,30,74,0.08)';
  const tooltipStyle = {
    backgroundColor: '#0a0a0f',
    border: '1px solid rgba(255,255,255,0.14)',
    borderRadius: '14px',
    color: '#FFFFFF',
    fontSize: '12px',
  };
  const tooltipTextStyle = {
    color: '#FFFFFF',
  };

  if (transactions.length === 0) {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">Reports</h1>
        <EmptyState
          icon={BarChart3}
          title="No analytics data yet"
          description="Add a few expenses or income entries to unlock category breakdowns, monthly comparisons, and 7-day trends."
          actionLabel="Add Transaction"
          onAction={openAddModal}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink-dark dark:text-ink-light">
          Reports & Insights
        </h1>
        <p className="text-xs text-ink-darkMuted dark:text-ink-muted mt-0.5">
          Visual breakdown of your spending habits
        </p>
      </div>

      {/* Donut Chart: Spending by Category */}
      <section className="glass-card p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-ink-dark dark:text-ink-light">
              Spending by Category
            </h2>
            <p className="num-pro text-xs text-ink-darkMuted dark:text-ink-muted">
              Total: {formatMoney(totalCategorySpend, currency)}
            </p>
          </div>
          <div className="flex rounded-xl p-1 bg-black/[0.05] dark:bg-white/[0.06] text-xs">
            <button
              type="button"
              onClick={() => setPieScope('month')}
              className={`px-3 py-1.5 rounded-lg font-medium ${
                pieScope === 'month'
                  ? 'bg-accent text-white'
                  : 'text-ink-darkMuted dark:text-ink-muted'
              }`}
            >
              This Month
            </button>
            <button
              type="button"
              onClick={() => setPieScope('all')}
              className={`px-3 py-1.5 rounded-lg font-medium ${
                pieScope === 'all'
                  ? 'bg-accent text-white'
                  : 'text-ink-darkMuted dark:text-ink-muted'
              }`}
            >
              All Time
            </button>
          </div>
        </div>

        {categoryData.length === 0 ? (
          <p className="text-sm text-ink-darkMuted dark:text-ink-muted py-10 text-center">
            No expenses recorded for this period.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={88}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {categoryData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    itemStyle={tooltipTextStyle}
                    labelStyle={tooltipTextStyle}
                    wrapperStyle={tooltipTextStyle}
                    formatter={(val) => formatMoney(val, currency)}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2.5">
              {categoryData.map((item) => {
                const pct =
                  totalCategorySpend > 0
                    ? Math.round((item.value / totalCategorySpend) * 100)
                    : 0;
                return (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate text-ink-dark dark:text-ink-light">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="num-pro text-xs text-ink-darkMuted dark:text-ink-muted">
                        {pct}%
                      </span>
                      <span className="num-pro font-medium text-ink-dark dark:text-ink-light">
                        {formatMoney(item.value, currency)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Line Chart: Last 7 Days */}
      <section className="glass-card p-5 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-ink-dark dark:text-ink-light">
            Last 7 Days Spending
          </h2>
          <p className="text-xs text-ink-darkMuted dark:text-ink-muted">
            Daily expense rhythm over the past week
          </p>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={last7DaysData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: axisColor, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: axisColor, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatMoney(v, currency, { compact: true })}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                itemStyle={tooltipTextStyle}
                labelStyle={tooltipTextStyle}
                wrapperStyle={tooltipTextStyle}
                formatter={(val) => [formatMoney(val, currency), 'Spent']}
              />
              <Line
                type="monotone"
                dataKey="spent"
                stroke="#c8f93c"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#c8f93c', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#c8f93c' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Bar Chart: Monthly Comparison */}
      <section className="glass-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-ink-dark dark:text-ink-light">
              Monthly Overview
            </h2>
            <p className="text-xs text-ink-darkMuted dark:text-ink-muted">
              Income vs expenses (last 6 months)
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-ink-darkMuted dark:text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-status-good" />
              Income
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#c4b5fd]" />
              Expense
            </span>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: axisColor, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: axisColor, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => formatMoney(v, currency, { compact: true })}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                itemStyle={tooltipTextStyle}
                labelStyle={tooltipTextStyle}
                wrapperStyle={tooltipTextStyle}
                formatter={(val, name) => [
                  formatMoney(val, currency),
                  name === 'income' ? 'Income' : 'Expense',
                ]}
              />
              <Bar dataKey="income" fill="#34D399" radius={[6, 6, 0, 0]} maxBarSize={24} />
              <Bar dataKey="expense" fill="#c4b5fd" radius={[6, 6, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}