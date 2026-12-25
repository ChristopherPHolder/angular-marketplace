import type { Book } from '@marketplace/sources/made-up/stand-in';

import { Decimal, toDecimal, toDay } from './formats';

/** Earnings a seller got before the buyers paid. */
export interface Advance {
  readonly id: string;
  readonly status: string;
  readonly reference: string;
  readonly merchantRef: string;
  readonly merchantName: string;
  readonly requested: Decimal;
  readonly discount: Decimal;
  readonly disbursed: Decimal;
  readonly receivables: number;
  readonly account: string;
  readonly schedule: string;
  readonly periodStart: string;
  readonly periodEnd: string;
  readonly createdOn: string;
  readonly valueDate: string | null;
}

/** What is there on the first day. */
export function firstAdvances({
  world,
  chance,
  at,
  money,
}: Book): readonly Advance[] {
  return world.sellers.slice(0, 30).map((seller, index) => {
    const gross = chance.between(400, 9_000);
    const fees = Math.round(gross * 2.5) / 100;
    const sellerId = seller.id;
    return {
      id: `FA-${index + 1}`,
      status: chance.weighted({
        SETTLED: 5,
        DISBURSED: 2,
        PLANNED: 1,
        IN_REVIEW: 1,
      }),
      reference: `FA-${7_000 + index}`,
      merchantRef: sellerId,
      merchantName: world.nameOf('seller', sellerId) ?? '',
      requested: toDecimal(money(gross)),
      discount: toDecimal(money(fees)),
      disbursed: toDecimal(money(gross - fees)),
      receivables: chance.between(1, 90),
      account: chance.pick(['Account ending in 204', 'Account ending in 771']),
      schedule: chance.weighted({ INSTANT: 1 }),
      periodStart: toDay(at(-chance.mostlyLow(31, 60))),
      periodEnd: toDay(at(-chance.mostlyLow(8, 30))),
      createdOn: toDay(at(-chance.mostlyLow(3, 7))),
      valueDate: chance.happens(0.6) ? toDay(at(chance.between(1, 4))) : null,
    };
  });
}
