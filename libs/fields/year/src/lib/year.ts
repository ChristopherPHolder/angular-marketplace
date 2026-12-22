/** Four digits. A year has no thousands separator, so it isn't written as a number. */
export function readYear(value: unknown): number | undefined {
  const year =
    typeof value === 'string' && /^\d{4}$/.test(value.trim())
      ? Number(value)
      : value;
  return typeof year === 'number' &&
    Number.isInteger(year) &&
    year >= 1000 &&
    year <= 9999
    ? year
    : undefined;
}
