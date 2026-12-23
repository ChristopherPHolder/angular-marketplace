import type { Money } from '@marketplace/toolkit/money';

const NOTES = [5, 10, 20, 50, 100, 200];
const MOST_SUGGESTIONS = 4;

/** What people put on the counter: exactly that, or the next notes that are enough. */
export function likelyCash({ amount, currency }: Money): readonly Money[] {
  if (amount <= 0) return [];
  const rounded = NOTES.map((note) => Math.ceil(amount / note) * note);
  return [...new Set([amount, ...rounded])]
    .sort((one, other) => one - other)
    .slice(0, MOST_SUGGESTIONS)
    .map((one) => ({ amount: one, currency }));
}

/** Nothing when it isn't enough. */
export function changeFor(total: Money, given: number): Money | undefined {
  const cents = Math.round(given * 100) - Math.round(total.amount * 100);
  return cents < 0
    ? undefined
    : { amount: cents / 100, currency: total.currency };
}
