import type { LedgerAccount } from './ledger-account';

/** Whether it counts towards profit and loss, not towards what is owned and owed. */
export function isProfitAccount({
  kind,
}: Pick<LedgerAccount, 'kind'>): boolean {
  return kind === 'income' || kind === 'expense';
}

export function ledgerAccountProblem({
  code,
  status,
  balance,
}: LedgerAccount): string | undefined {
  if (!/^[0-9]{3,6}$/.test(code)) return 'A number has three to six digits';
  if (status === 'closed' && balance.amount !== 0)
    return 'Only an empty account can be closed';
  return undefined;
}
