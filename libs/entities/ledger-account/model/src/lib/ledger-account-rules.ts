import type { LedgerAccount } from './ledger-account';
import type { LedgerAccountStatus } from './ledger-account-options';

/** What to call one, in a list or a page title. */
export function ledgerAccountTitle(ledgerAccount: LedgerAccount): string {
  return ledgerAccount.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<LedgerAccountStatus, readonly LedgerAccountStatus[]>
> = {
  open: ['locked', 'closed'],
  locked: ['open', 'closed'],
  closed: [],
};

const OPEN: readonly LedgerAccountStatus[] = ['open', 'locked'];

export function nextLedgerAccountStatuses({
  status,
}: Pick<LedgerAccount, 'status'>): readonly LedgerAccountStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canLedgerAccountBecome(
  { status }: Pick<LedgerAccount, 'status'>,
  next: LedgerAccountStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isLedgerAccountOpen({
  status,
}: Pick<LedgerAccount, 'status'>): boolean {
  return OPEN.includes(status);
}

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
