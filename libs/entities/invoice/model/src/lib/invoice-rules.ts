import { Money, percentageOf, sumMoney } from '@marketplace/toolkit/money';
import type { Invoice, InvoiceLine } from './invoice';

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
