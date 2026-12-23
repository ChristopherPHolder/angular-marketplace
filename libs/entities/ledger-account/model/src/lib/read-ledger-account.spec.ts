import { readLedgerAccount } from './read-ledger-account';
import {
  ledgerAccountWords,
  selectLedgerAccounts,
} from './select-ledger-accounts';
import type { LedgerAccount } from './ledger-account';

const ledgerAccount: LedgerAccount = {
  id: 'demo:1',
  status: 'open',
  code: '1200',
  name: 'Bank',
  kind: 'asset',
  balance: { amount: 0, currency: 'EUR' },
  entries: 0,
};

describe(readLedgerAccount, () => {
  it('reads what we send, and nothing else', () => {
    expect(readLedgerAccount({ ...ledgerAccount, surprise: true })).toEqual(
      ledgerAccount,
    );
  });

  it('refuses it without code', () => {
    expect(
      readLedgerAccount({ ...ledgerAccount, code: undefined }),
    ).toBeUndefined();
    expect(
      readLedgerAccount({ ...ledgerAccount, status: 'made-up' }),
    ).toBeUndefined();
    expect(readLedgerAccount('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readLedgerAccount({ ...ledgerAccount, note: Symbol() })).toEqual(
      ledgerAccount,
    );
  });
});

describe(selectLedgerAccounts, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...ledgerAccount,
      id: `demo:${id}`,
    }));
    const all = [ledgerAccount, ...others];

    expect(ledgerAccountWords(ledgerAccount)).toContain('1200');
    expect(
      selectLedgerAccounts(all, { text: '1200', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectLedgerAccounts(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectLedgerAccounts(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
