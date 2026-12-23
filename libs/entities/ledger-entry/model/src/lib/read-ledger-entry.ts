import type { LedgerEntry } from './ledger-entry';
import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LEDGER_ENTRY_STATUSES,
} from './ledger-entry-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<LedgerEntry>(
  {
    id: text,
    status: oneOf(LEDGER_ENTRY_STATUSES),
    text: text,
    accountId: text,
    accountName: text,
    amount: money,
    side: oneOf(LEDGER_ENTRY_SIDE_OPTIONS),
    bookedOn: moment,
  },
  {
    taxRate: number,
    receipt: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readLedgerEntry(value: unknown): LedgerEntry | undefined {
  return read(value);
}
