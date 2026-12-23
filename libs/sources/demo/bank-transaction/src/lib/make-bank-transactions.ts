import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { BankTransaction } from '@marketplace/entities/bank-transaction/model';

const PAYING = [
  'Harbour Supply',
  'Card provider',
  'Lantern Studio',
  'Mill Lane Traders',
];
const PAID = [
  'City Works',
  'Parcel service',
  'Office landlord',
  'Cloud hosting',
];

/** Bank movements on the first day, the same ones every time the server starts. */
export function makeBankTransactions(
  demo: DemoStart,
  chance: Chance,
): readonly BankTransaction[] {
  return count(120, (number) => {
    const out = chance.happens(0.45);
    const counterparty = chance.pick(out ? PAID : PAYING);
    return {
      id: `demo:${number}`,
      status: chance.weighted({ matched: 7, new: 3, ignored: 1 }),
      counterparty,
      purpose: out ? `Bill ${3_000 + number}` : `Invoice ${2_000 + number}`,
      amount: demo.money((out ? -1 : 1) * chance.between(20, 5_000)),
      method: chance.pick(['transfer', 'direct-debit', 'card'] as const),
      reference: chance.happens(0.7) ? `REF-${7_000 + number}` : undefined,
      account: out ? 'Payouts' : 'Main account',
      bookedAt: demo.at(-chance.mostlyLow(0, 60)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
