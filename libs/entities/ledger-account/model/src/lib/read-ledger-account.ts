import type { LedgerAccount } from './ledger-account';
import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LEDGER_ACCOUNT_STATUSES,
} from './ledger-account-options';
import { money, number, object, oneOf, text } from './readers';

const read = object<LedgerAccount>(
  {
    id: text,
    status: oneOf(LEDGER_ACCOUNT_STATUSES),
    code: text,
    name: text,
    kind: oneOf(LEDGER_ACCOUNT_KIND_OPTIONS),
    balance: money,
    entries: number,
  },
  {
    note: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readLedgerAccount(value: unknown): LedgerAccount | undefined {
  return read(value);
}
