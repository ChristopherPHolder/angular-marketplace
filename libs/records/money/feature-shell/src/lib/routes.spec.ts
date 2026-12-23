import { routes } from './routes';

describe('routes of records/money', () => {
  it('has a list and a record page for each kind of thing', () => {
    expect(routes[0].children?.map(({ path }) => path)).toEqual([
      '',
      'payments',
      'payments/:id',
      'payouts',
      'payouts/:id',
      'ledger-accounts',
      'ledger-accounts/:id',
      'ledger-entries',
      'ledger-entries/:id',
      'bank-transactions',
      'bank-transactions/:id',
      'budgets',
      'budgets/:id',
      'covers',
      'covers/:id',
      'reports',
      'reports/:id',
    ]);
  });
});
