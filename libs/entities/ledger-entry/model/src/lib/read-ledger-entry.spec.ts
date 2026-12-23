import { readLedgerEntry } from './read-ledger-entry';
import { ledgerEntryWords, selectLedgerEntries } from './select-ledger-entries';
import type { LedgerEntry } from './ledger-entry';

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

describe(readLedgerEntry, () => {
  it('reads what we send, and nothing else', () => {
    expect(readLedgerEntry({ ...ledgerEntry, surprise: true })).toEqual(
      ledgerEntry,
    );
  });

  it('refuses it without text', () => {
    expect(
      readLedgerEntry({ ...ledgerEntry, text: undefined }),
    ).toBeUndefined();
    expect(
      readLedgerEntry({ ...ledgerEntry, status: 'made-up' }),
    ).toBeUndefined();
    expect(readLedgerEntry('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readLedgerEntry({ ...ledgerEntry, taxRate: Symbol() })).toEqual(
      ledgerEntry,
    );
  });
});

describe(selectLedgerEntries, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...ledgerEntry,
      id: `demo:${id}`,
    }));
    const all = [ledgerEntry, ...others];

    expect(ledgerEntryWords(ledgerEntry)).toContain('Office rent');
    expect(
      selectLedgerEntries(all, { text: 'office', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectLedgerEntries(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectLedgerEntries(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
