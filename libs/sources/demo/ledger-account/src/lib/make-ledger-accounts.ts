import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  LEDGER_ACCOUNTS,
} from '@marketplace/sources/made-up/world';
import type { LedgerAccount } from '@marketplace/entities/ledger-account/model';

/** Accounts in the books on the first day, the same ones every time the server starts. */
export function makeLedgerAccounts(
  demo: DemoStart,
  chance: Chance,
): readonly LedgerAccount[] {
  return LEDGER_ACCOUNTS.map(([code, name, kind], index) => ({
    id: `demo:${index + 1}`,
    status:
      index === LEDGER_ACCOUNTS.length - 1
        ? ('locked' as const)
        : ('open' as const),
    code,
    name,
    kind,
    balance: demo.money(chance.between(200, 60_000)),
    entries: chance.between(3, 200),
    note: chance.happens(0.4)
      ? `Everything about ${name.toLowerCase()}.`
      : undefined,
  }));
}
