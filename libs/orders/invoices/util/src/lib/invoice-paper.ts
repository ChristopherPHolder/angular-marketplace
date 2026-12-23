import type { InvoiceDocument } from '@marketplace/core/documents/util';
import type { Invoice } from '@marketplace/entities/invoice/model';

/** An invoice the way it is printed. Prices on it are without tax. */
export function invoicePaper(invoice: Invoice): InvoiceDocument {
  const { number, orderName, paidAt, total } = invoice;
  return {
    number,
    date: day(invoice.issuedAt),
    due: day(invoice.dueAt),
    seller: { name: invoice.issuer, address: [] },
    customer: { name: invoice.recipient, address: [] },
    facts: orderName ? [{ label: 'Order', value: orderName }] : [],
    currency: total.currency,
    pricesIncludeTax: false,
    lines: invoice.lines.map(({ text, quantity, price }) => ({
      label: text,
      quantity,
      price,
      taxRate: invoice.taxRate,
    })),
    paid: invoice.status === 'paid' || paidAt ? total : undefined,
  };
}

const day = (moment: string) => moment.slice(0, 10);
