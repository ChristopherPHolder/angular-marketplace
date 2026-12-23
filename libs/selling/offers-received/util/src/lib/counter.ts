import type { Offer } from '@marketplace/entities/offer/model';
import type { Money } from '@marketplace/toolkit/money';

type Prices = Pick<Offer, 'amount' | 'askingPrice'>;

export interface CounterIdea {
  readonly label: string;
  readonly amount: Money;
}

/** People like round numbers, and a round number is easier to agree on. */
function round(amount: number): number {
  if (amount < 20) return Math.round(amount * 2) / 2;
  if (amount < 200) return Math.round(amount);
  if (amount < 2000) return Math.round(amount / 5) * 5;
  return Math.round(amount / 50) * 50;
}

/** What a seller could ask for instead: only what is between both prices. */
export function counterIdeas({
  amount,
  askingPrice,
}: Prices): readonly CounterIdea[] {
  const gap = askingPrice.amount - amount.amount;
  const seen = new Set<number>();
  return [
    { label: 'A little more', share: 0.25 },
    { label: 'Meet in the middle', share: 0.5 },
    { label: 'Nearly your price', share: 0.8 },
  ].flatMap(({ label, share }) => {
    const wanted = round(amount.amount + gap * share);
    const isBetween = wanted > amount.amount && wanted < askingPrice.amount;
    if (!isBetween || seen.has(wanted)) return [];
    seen.add(wanted);
    return [{ label, amount: { ...askingPrice, amount: wanted } }];
  });
}

/** Why this can’t be asked for, in English for the `text` pipe. */
export function counterProblem(
  { amount, askingPrice }: Prices,
  wanted: number | null,
): string | undefined {
  if (!wanted || wanted <= 0) return 'Say how much you want';
  if (wanted <= amount.amount) return 'They offer that already. Accept it.';
  if (wanted > askingPrice.amount) return 'That is more than your own price';
  return undefined;
}
