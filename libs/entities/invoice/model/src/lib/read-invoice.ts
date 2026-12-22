import type { Invoice, InvoiceLine } from './invoice';
import { INVOICE_KIND_OPTIONS, INVOICE_STATUSES } from './invoice-options';
import { listOf, moment, money, number, object, oneOf, text } from './readers';

const readInvoiceLine = object<InvoiceLine>(
  {
    text: text,
    quantity: number,
    price: money,
  },
  {},
);

const read = object<Invoice>(
  {
    id: text,
    status: oneOf(INVOICE_STATUSES),
    number: text,
    issuer: text,
    recipient: text,
    kind: oneOf(INVOICE_KIND_OPTIONS),
    lines: listOf(readInvoiceLine),
    net: money,
    tax: money,
    total: money,
    taxRate: number,
    issuedAt: moment,
    dueAt: moment,
  },
  {
    orderId: text,
    orderName: text,
    paidAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readInvoice(value: unknown): Invoice | undefined {
  return read(value);
}
