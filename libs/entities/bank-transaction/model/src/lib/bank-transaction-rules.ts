import type { BankTransaction } from './bank-transaction';
import type { BankTransactionStatus } from './bank-transaction-options';

/** What to call one, in a list or a page title. */
export function bankTransactionTitle(bankTransaction: BankTransaction): string {
  return bankTransaction.counterparty;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<BankTransactionStatus, readonly BankTransactionStatus[]>
> = {
  new: ['matched', 'ignored'],
  matched: ['new'],
  ignored: ['new'],
};

const OPEN: readonly BankTransactionStatus[] = ['new'];

export function nextBankTransactionStatuses({
  status,
}: Pick<BankTransaction, 'status'>): readonly BankTransactionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canBankTransactionBecome(
  { status }: Pick<BankTransaction, 'status'>,
  next: BankTransactionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isBankTransactionOpen({
  status,
}: Pick<BankTransaction, 'status'>): boolean {
  return OPEN.includes(status);
}

export function isMoneyIn({
  amount,
}: Pick<BankTransaction, 'amount'>): boolean {
  return amount.amount > 0;
}

export function bankTransactionProblem({
  amount,
}: BankTransaction): string | undefined {
  return amount.amount === 0 ? 'Nothing moved' : undefined;
}
