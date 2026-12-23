import type { Offer } from '@marketplace/entities/offer/model';

export interface PriceMark {
  readonly kind: 'asked' | 'offered' | 'others' | 'counter';
  readonly amount: number;
  /** From 0 to 100, on a line that starts at the lowest and ends at the highest. */
  readonly at: number;
}

/**
 * All prices somebody named for one thing, on one line. The line has some room at
 * both ends, so that no mark sits on its edge.
 */
export function priceLine(
  offer: Pick<Offer, 'id' | 'amount' | 'askingPrice'>,
  {
    others = [],
    counter,
  }: {
    readonly others?: readonly Pick<Offer, 'id' | 'amount'>[];
    readonly counter?: number;
  } = {},
): readonly PriceMark[] {
  const marks: Omit<PriceMark, 'at'>[] = [
    ...others
      .filter(({ id }) => id !== offer.id)
      .map(({ amount }) => ({
        kind: 'others' as const,
        amount: amount.amount,
      })),
    { kind: 'asked', amount: offer.askingPrice.amount },
    ...(counter ? [{ kind: 'counter' as const, amount: counter }] : []),
    { kind: 'offered', amount: offer.amount.amount },
  ];
  const amounts = marks.map(({ amount }) => amount);
  const [low, high] = [Math.min(...amounts), Math.max(...amounts)];
  const room = (high - low || high || 1) * 0.1;
  const start = low - room;
  const length = high + room - start;
  return marks.map((mark) => ({
    ...mark,
    at: Math.round(((mark.amount - start) / length) * 1000) / 10,
  }));
}
