import type { BankTransaction } from './bank-transaction';
import {
  bankTransactionProblem,
  canBankTransactionBecome,
  isBankTransactionOpen,
  isMoneyIn,
  nextBankTransactionStatuses,
} from './bank-transaction-rules';

const bankTransaction: BankTransaction = {
  id: 'demo:1',
  status: 'new',
  counterparty: 'Harbour Supply',
  purpose: 'Invoice 2041',
  amount: { amount: -4000, currency: 'EUR' },
  method: 'transfer',
  account: 'Main account',
  bookedAt: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<BankTransaction> = {}): BankTransaction => ({
  ...bankTransaction,
  ...changes,
});

describe('the rules of a bank movement', () => {
  it('goes from new only where it may', () => {
    const one = create({ status: 'new' });

    expect(nextBankTransactionStatuses(one)).toEqual(['matched', 'ignored']);
    expect(canBankTransactionBecome(one, 'matched')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isBankTransactionOpen(create({ status: 'new' }))).toBe(true);
    expect(isBankTransactionOpen(create({ status: 'matched' }))).toBe(false);
  });

  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('tells money in from money out', () => {
    expect(isMoneyIn({ amount: euros(5) })).toBe(true);
    expect(isMoneyIn({ amount: euros(-5) })).toBe(false);
    expect(bankTransactionProblem(create({ amount: euros(0) }))).toBe(
      'Nothing moved',
    );
  });
});
