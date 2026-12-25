import type { BankTransaction } from './bank-transaction';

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
