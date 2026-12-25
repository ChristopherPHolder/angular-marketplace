import type { Quote } from './quote';

/** What paying monthly costs on top, or `undefined` when it is paid at once. */
export function extraCost({
  total,
  monthly,
  months,
}: Quote): number | undefined {
  if (!monthly || !months) return undefined;
  return Math.max(
    0,
    Math.round((monthly.amount * months - total.amount) * 100) / 100,
  );
}

/** The cheapest somebody can still accept. */
export function bestQuote(
  quotes: readonly Quote[],
  now = new Date(),
): Quote | undefined {
  return quotes
    .filter(
      ({ status, validUntil }) =>
        status === 'offered' && Date.parse(validUntil) > now.getTime(),
    )
    .sort((one, other) => one.total.amount - other.total.amount)[0];
}
