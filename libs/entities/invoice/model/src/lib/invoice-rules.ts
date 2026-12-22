import { Money, percentageOf, sumMoney } from '@marketplace/toolkit/money';
import type { Invoice, InvoiceLine } from './invoice';
import type { InvoiceStatus } from './invoice-options';

/** What to call one, in a list or a page title. */
export function invoiceTitle(invoice: Invoice): string {
  return invoice.number;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<InvoiceStatus, readonly InvoiceStatus[]>> = {
  draft: ['open', 'cancelled'],
  open: ['paid', 'overdue', 'cancelled'],
  overdue: ['paid', 'cancelled'],
  paid: [],
  cancelled: [],
};

const OPEN: readonly InvoiceStatus[] = ['draft', 'open', 'overdue'];

export function nextInvoiceStatuses({
  status,
}: Pick<Invoice, 'status'>): readonly InvoiceStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canInvoiceBecome(
  { status }: Pick<Invoice, 'status'>,
  next: InvoiceStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isInvoiceOpen({ status }: Pick<Invoice, 'status'>): boolean {
  return OPEN.includes(status);
}

export function invoiceTotals(
  lines: readonly InvoiceLine[],
  taxRate: number,
  currency: string,
): { readonly net: Money; readonly tax: Money; readonly total: Money } {
  const net = sumMoney(
    lines.map(({ price, quantity }) => ({
      ...price,
      amount: price.amount * quantity,
    })),
    currency,
  );
  const tax = percentageOf(net, taxRate);
  return { net, tax, total: sumMoney([net, tax], currency) };
}

/** Also when nobody has changed its status yet. */
export function isInvoiceOverdue(
  { status, dueAt }: Invoice,
  now = new Date(),
): boolean {
  return (
    status === 'overdue' ||
    (status === 'open' && Date.parse(dueAt) < now.getTime())
  );
}
