function escapeCSV(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportTransactionsToCSV(transactions = [], currency = 'USD') {
  const headers = ['Date', 'Type', 'Category', `Amount (${currency})`, 'Note'];
  const rows = transactions.map((tx) => [
    escapeCSV(tx.date || ''),
    escapeCSV(tx.type || 'expense'),
    escapeCSV(tx.category || 'Other'),
    escapeCSV((Number(tx.amount) || 0).toFixed(2)),
    escapeCSV(tx.note || ''),
  ]);
  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `noirledger-transactions-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
