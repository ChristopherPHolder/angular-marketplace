/** `formatMoney(1200, 'EUR')` → `€1,200`. */
export function formatMoney(amount: number, currency = 'EUR'): string {
  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
