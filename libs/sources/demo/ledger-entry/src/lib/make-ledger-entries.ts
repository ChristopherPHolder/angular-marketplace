import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

/** Without what is worked out each time: names that follow from the rest. */
export type LedgerEntryRecord = Omit<LedgerEntry, 'accountName'>;

const ENTRIES = [
  ['Sales of the week', 5, 'credit'],
  ['Office rent', 8, 'debit'],
  ['Parcel service', 9, 'debit'],
  ['Money from the card provider', 1, 'debit'],
  ['Wages', 7, 'debit'],
  ['Fees from sellers', 6, 'credit'],
] as const;

/** Entries on the first day, the same ones every time the server starts. */
export function makeLedgerEntries(
  demo: DemoStart,
  chance: Chance,
): readonly LedgerEntryRecord[] {
  return count(120, (number) => {
    const [text, account, side] = chance.pick(ENTRIES);
    return {
      id: `demo:${number}`,
      status: chance.weighted({ posted: 8, draft: 2, cancelled: 1 }),
      text,
      accountId: `demo:${account}`,
      side,
      amount: demo.money(chance.between(10, 4_000)),
      taxRate: chance.happens(0.6) ? 20 : undefined,
      receipt: `R-${2_000 + number}`,
      bookedOn: demo.at(-chance.mostlyLow(0, 90)),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
