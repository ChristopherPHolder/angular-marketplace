import type { Book } from './book';

import { Cents, toCents } from './formats';

/** Something off, with or without a code. */
export interface Discount {
  readonly id: string;
  readonly status: string;
  readonly title: string;
  readonly code: string | null;
  readonly type: string;
  readonly percent_off: number | null;
  readonly amount_off: Cents | null;
  readonly minimum_purchase: Cents | null;
  readonly terms: string | null;
  readonly usage_count: number;
  readonly usage_limit: number | null;
  readonly starts_at: string;
  readonly ends_at: string;
}

/** What can be said about one. The rest is up to them. */
export type DiscountInput = Omit<Discount, 'id' | 'usage_count'>;

/** What is there on the first day. */
export function firstDiscounts({
  chance,
  at,
  money,
}: Book): readonly Discount[] {
  return Array.from({ length: 20 }, (_, index) => index).map((_, index) => {
    return {
      id: `disc_${index + 1}`,
      status: chance.weighted({ ACTIVE: 5, PLANNED: 1, ENDED: 2 }),
      title: `${chance.pick(['Welcome', 'Clear out', 'Second one', 'Weekend'])} ${index + 1}`,
      code: chance.happens(0.6)
        ? chance.pick(['WELCOME10', 'SPRING', 'FREESHIP'])
        : null,
      type: chance.pick([
        'PERCENTAGE',
        'AMOUNT',
        'FREE_DELIVERY',
        'BUNDLE',
        'REWARD',
      ]),
      percent_off: chance.happens(0.6) ? chance.between(5, 50) : null,
      amount_off: chance.happens(0.6)
        ? toCents(money(chance.between(5, 40)))
        : null,
      minimum_purchase: chance.happens(0.6)
        ? toCents(money(chance.between(20, 100)))
        : null,
      terms: chance.happens(0.6)
        ? chance.pick([
            'Once per person. Not together with other codes.',
            'While there are some left.',
          ])
        : null,
      usage_count: chance.between(0, 400),
      usage_limit: chance.happens(0.6) ? chance.between(400, 1000) : null,
      starts_at: at(chance.between(-60, 10)),
      ends_at: at(chance.between(11, 60)),
    };
  });
}

/** Fills in what they add themselves when somebody makes one. */
export function newDiscount(input: DiscountInput, id: string): Discount {
  return { usage_count: 0, ...input, id };
}
