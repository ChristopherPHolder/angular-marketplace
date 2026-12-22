import { readInvoice } from './read-invoice';
import { invoiceWords, selectInvoices } from './select-invoices';
import type { Invoice } from './invoice';

const invoice: Invoice = {
  id: 'demo:1',
  status: 'draft',
  number: 'INV-3001',
  issuer: 'Fennel & Finch',
  recipient: 'Ada Field',
  kind: 'purchase',
  lines: [
    {
      text: 'Item as ordered',
      quantity: 1,
      price: { amount: 10, currency: 'EUR' },
    },
  ],
  net: { amount: 20, currency: 'EUR' },
  tax: { amount: 4, currency: 'EUR' },
  total: { amount: 24, currency: 'EUR' },
  taxRate: 5,
  issuedAt: '2026-03-09T12:00:00Z',
  dueAt: '2026-03-09T12:00:00Z',
};

describe(readInvoice, () => {
  it('reads what we send, and nothing else', () => {
    expect(readInvoice({ ...invoice, surprise: true })).toEqual(invoice);
  });

  it('refuses it without number', () => {
    expect(readInvoice({ ...invoice, number: undefined })).toBeUndefined();
    expect(readInvoice({ ...invoice, status: 'made-up' })).toBeUndefined();
    expect(readInvoice('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readInvoice({ ...invoice, paidAt: Symbol() })).toEqual(invoice);
  });
});

describe(selectInvoices, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...invoice, id: `demo:${id}` }));
    const all = [invoice, ...others];

    expect(invoiceWords(invoice)).toContain('INV-3001');
    expect(
      selectInvoices(all, { text: 'inv-3001', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectInvoices(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectInvoices(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
