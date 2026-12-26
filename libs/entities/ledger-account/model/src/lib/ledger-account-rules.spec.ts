import type { LedgerAccount } from './ledger-account';
import { isProfitAccount, ledgerAccountProblem } from './ledger-account-rules';

const ledgerAccount: LedgerAccount = {
  id: 'demo:1',
  status: 'open',
  code: '1200',
  name: 'Bank',
  kind: 'asset',
  balance: { amount: 0, currency: 'EUR' },
  entries: 0,
};
const create = (changes: Partial<LedgerAccount> = {}): LedgerAccount => ({
  ...ledgerAccount,
  ...changes,
});

describe('the rules of an account in the books', () => {
  it('counts income and costs towards the profit', () => {
    expect(isProfitAccount({ kind: 'income' })).toBe(true);
    expect(isProfitAccount({ kind: 'asset' })).toBe(false);
  });

  it('needs a number made of digits', () => {
    expect(ledgerAccountProblem(create({ code: '1200' }))).toBeUndefined();
    expect(ledgerAccountProblem(create({ code: 'bank' }))).toBe(
      'A number has three to six digits',
    );
  });
});
