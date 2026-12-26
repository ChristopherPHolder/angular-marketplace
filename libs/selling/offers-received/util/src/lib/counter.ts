import type { Offer } from '@marketplace/entities/offer/model';
import { type Money, friendlyAmount } from '@marketplace/toolkit/money';

type Prices = Pick<Offer, 'amount' | 'askingPrice'>;

export interface CounterIdea {
  readonly label: string;
  readonly amount: Money;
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
    const wanted = friendlyAmount(amount.amount + gap * share);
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
