import { readBankTransaction } from './read-bank-transaction';
import {
  bankTransactionWords,
  selectBankTransactions,
} from './select-bank-transactions';
import type { BankTransaction } from './bank-transaction';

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

describe(readBankTransaction, () => {
  it('reads what we send, and nothing else', () => {
    expect(readBankTransaction({ ...bankTransaction, surprise: true })).toEqual(
      bankTransaction,
    );
  });

  it('refuses it without counterparty', () => {
    expect(
      readBankTransaction({ ...bankTransaction, counterparty: undefined }),
    ).toBeUndefined();
    expect(
      readBankTransaction({ ...bankTransaction, status: 'made-up' }),
    ).toBeUndefined();
    expect(readBankTransaction('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(
      readBankTransaction({ ...bankTransaction, reference: Symbol() }),
    ).toEqual(bankTransaction);
  });
});

describe(selectBankTransactions, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...bankTransaction,
      id: `demo:${id}`,
    }));
    const all = [bankTransaction, ...others];

    expect(bankTransactionWords(bankTransaction)).toContain('Harbour Supply');
    expect(
      selectBankTransactions(all, {
        text: 'harbour',
        sort: '-id',
        pageSize: 3,
      }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectBankTransactions(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectBankTransactions(all, { text: 'zebra crossing' }).total).toBe(
      0,
    );
  });
});
