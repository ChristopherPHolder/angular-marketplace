import type { Invoice } from '@marketplace/entities/invoice/model';
import { byYear } from './by-year';
import { invoicePaper } from './invoice-paper';
import { invoiceTable } from './invoice-table';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

const invoice: Invoice = {
  id: 'demo:1',
  status: 'paid',
  number: 'R-7',
  orderName: '1024',
  issuer: 'Lamps, Lights & Co',
  recipient: 'Ada Buyer',
  kind: 'purchase',
  lines: [{ text: 'Lamp', quantity: 2, price: euros(50) }],
  net: euros(100),
  tax: euros(20),
  total: euros(120),
  taxRate: 20,
  issuedAt: '2026-02-01T10:00:00Z',
  dueAt: '2026-02-15T10:00:00Z',
  paidAt: '2026-02-03T10:00:00Z',
};

describe(byYear, () => {
  it('adds up a year, and takes away what was credited', () => {
    const years = byYear([
      invoice,
      { ...invoice, kind: 'credit-note', total: euros(20), tax: euros(3) },
      { ...invoice, status: 'cancelled' },
      { ...invoice, issuedAt: '2025-12-31T10:00:00Z' },
    ]);

    expect(years).toMatchObject([
      { year: '2026', total: euros(100), tax: euros(17) },
      { year: '2025', total: euros(120), tax: euros(20) },
    ]);
  });
});

describe(invoicePaper, () => {
  it('says that nothing is left to pay once it was paid', () => {
    expect(invoicePaper(invoice)).toMatchObject({
      date: '2026-02-01',
      due: '2026-02-15',
      facts: [{ label: 'Order', value: '1024' }],
      lines: [{ label: 'Lamp', quantity: 2, taxRate: 20 }],
      paid: euros(120),
    });
  });

  it('asks for all of it before', () => {
    const open = { ...invoice, status: 'open', paidAt: undefined } as const;

    expect(invoicePaper(open).paid).toBeUndefined();
  });
});

describe(invoiceTable, () => {
  it('has a row for each, and quotes names with a comma', () => {
    const [, row] = invoiceTable([invoice], (text) => text).split('\r\n');

    expect(row).toBe(
      'R-7,2026-02-01,"Lamps, Lights & Co",100,20,20,120,EUR,2026-02-03',
    );
  });
});
