import type { Invoice } from './invoice';
import {
  canInvoiceBecome,
  invoiceTotals,
  isInvoiceOpen,
  isInvoiceOverdue,
  nextInvoiceStatuses,
} from './invoice-rules';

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
const create = (changes: Partial<Invoice> = {}): Invoice => ({
  ...invoice,
  ...changes,
});

describe('the rules of an invoice', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextInvoiceStatuses(one)).toEqual(['open', 'cancelled']);
    expect(canInvoiceBecome(one, 'open')).toBe(true);
    expect(canInvoiceBecome(one, 'overdue')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isInvoiceOpen(create({ status: 'draft' }))).toBe(true);
    expect(isInvoiceOpen(create({ status: 'paid' }))).toBe(false);
  });

  it('adds tax on top', () => {
    const lines = [
      { text: 'Plan', quantity: 3, price: { amount: 10.5, currency: 'EUR' } },
    ];

    expect(invoiceTotals(lines, 20, 'EUR')).toMatchObject({
      net: { amount: 31.5 },
      tax: { amount: 6.3 },
      total: { amount: 37.8 },
    });
  });

  it('is overdue the day after, unless it was paid', () => {
    const later = new Date('2026-05-01T12:00:00Z');

    expect(isInvoiceOverdue(create({ status: 'open' }), later)).toBe(true);
    expect(isInvoiceOverdue(create({ status: 'paid' }), later)).toBe(false);
  });
});
