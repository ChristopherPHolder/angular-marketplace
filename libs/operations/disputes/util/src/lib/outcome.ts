import { Money, percentageOf } from '@marketplace/toolkit/money';
import type { Fact } from './facts';

/** Who gets the money. */
export type Outcome = 'buyer' | 'split' | 'seller';

export interface OutcomeOption {
  readonly value: Outcome;
  readonly label: string;
  /** What both sides read, ready to send or to change. */
  readonly words: string;
}

export const OUTCOMES: readonly OutcomeOption[] = [
  {
    value: 'buyer',
    label: 'All of it goes back to the buyer',
    words:
      'We looked at what both of you told us. The buyer gets all of the money back.',
  },
  {
    value: 'split',
    label: 'They share it',
    words:
      'We looked at what both of you told us. Both of you have a point, so the buyer gets a part of the money back and the seller keeps the rest.',
  },
  {
    value: 'seller',
    label: 'The seller keeps it',
    words:
      'We looked at what both of you told us. Everything went the way it was agreed, so the seller keeps the money.',
  },
];

/** What the facts point to. A person decides. */
export function suggestOutcome(facts: readonly Fact[]): Outcome | undefined {
  if (facts.some(({ id }) => id === 'small')) return 'buyer';
  const count = (side: Fact['speaksFor']) =>
    facts.filter(({ speaksFor }) => speaksFor === side).length;
  const [buyer, seller] = [count('buyer'), count('seller')];
  if (buyer > seller) return 'buyer';
  if (seller > buyer) return 'seller';
  return buyer ? 'split' : undefined;
}

/** What goes back to the buyer. The share only counts when they share it. */
export function paidBack(amount: Money, outcome: Outcome, share = 50): Money {
  const part = { buyer: 100, split: share, seller: 0 }[outcome];
  return percentageOf(amount, part);
}
