/** How a number is written: money without cents, everything else with one digit at most. */
export function metricFormat(
  unit: string,
  currency: string,
): Intl.NumberFormatOptions {
  return unit === 'money'
    ? { style: 'currency', currency, maximumFractionDigits: 0 }
    : { maximumFractionDigits: 1 };
}
