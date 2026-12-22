/** In percent: 40 is 40%, not 0.4. */
export function readPercentage(value: unknown): number | undefined {
  const number =
    typeof value === 'string' && /^-?\d+(\.\d+)?\s*%?$/.test(value.trim())
      ? parseFloat(value)
      : value;
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : undefined;
}
