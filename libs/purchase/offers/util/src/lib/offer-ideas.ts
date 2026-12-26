import { type Money, friendlyAmount } from '@marketplace/toolkit/money';

export interface OfferIdea {
  readonly amount: Money;
  /** How much less than the price, in percent. */
  readonly below: number;
}

/** Prices worth a try: a little less, and less. */
const LESS = [0.05, 0.1, 0.15, 0.2];

export function offerIdeas(price: Money): readonly OfferIdea[] {
  const amounts = LESS.map((less) => friendlyAmount(price.amount * (1 - less)));
  return [...new Set(amounts)]
    .filter((amount) => amount > 0 && amount < price.amount)
    .map((amount) => ({
      amount: { ...price, amount },
      below: Math.round((1 - amount / price.amount) * 100),
    }));
}

/** What sellers usually make of it, from the best to the worst. */
export const OUTLOOKS = [
  { from: 0.92, name: 'good', text: 'Close to the price. That often works.' },
  {
    from: 0.75,
    name: 'fair',
    text: 'Worth a try. The seller may ask for a little more.',
  },
  { from: 0, name: 'low', text: 'Far below the price. Most sellers say no.' },
] as const;

export type Outlook = (typeof OUTLOOKS)[number];

export function outlookOf(amount: number, price: Money): Outlook {
  const share = price.amount ? amount / price.amount : 1;
  return OUTLOOKS.find(({ from }) => share >= from) ?? OUTLOOKS[2];
}

/** Why this can’t be offered, in English for the `text` pipe. */
export function offerProblem(
  amount: number | null,
  price: Money,
): string | undefined {
  if (!amount || amount <= 0) return 'Say what you would pay';
  if (amount > price.amount) return 'It costs less than that';
  return undefined;
}
