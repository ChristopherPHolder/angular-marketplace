import type { LedgerEntry } from './ledger-entry';
import { ledgerEntryProblem, signedAmount } from './ledger-entry-rules';

const ledgerEntry: LedgerEntry = {
  id: 'demo:1',
  status: 'draft',
  text: 'Office rent',
  accountId: 'demo:1',
  accountName: 'Somebody',
  amount: { amount: 10, currency: 'EUR' },
  side: 'debit',
  bookedOn: '2026-03-09T12:00:00Z',
};
const create = (changes: Partial<LedgerEntry> = {}): LedgerEntry => ({
  ...ledgerEntry,
  ...changes,
});

describe('the rules of an entry', () => {
  const euros = (amount: number) => ({ amount, currency: 'EUR' });

  it('counts credit down', () => {
    expect(signedAmount({ amount: euros(5), side: 'credit' })).toEqual(
      euros(-5),
    );
  });

  it('is only posted with a receipt', () => {
    expect(
      ledgerEntryProblem(
        create({ amount: euros(5), status: 'posted', receipt: undefined }),
      ),
    ).toBe('Say which receipt it is');
  });
});
