export const DEFAULT_EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Bills',
  'Shopping',
  'Health',
  'Education',
  'Other',
];

export const DEFAULT_INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Gift',
  'Investment',
  'Other',
];

export function getCategoriesForType(type, customCategories = []) {
  const defaults = type === 'income' ? DEFAULT_INCOME_CATEGORIES : DEFAULT_EXPENSE_CATEGORIES;
  const customNames = customCategories
    .filter((cat) => !cat.type || cat.type === type || cat.type === 'both')
    .map((cat) => cat.name);
  return Array.from(new Set([...defaults, ...customNames]));
}
