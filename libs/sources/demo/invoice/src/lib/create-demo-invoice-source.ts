import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Invoice,
  INVOICE_KIND,
  InvoiceDraft,
} from '@marketplace/entities/invoice/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { InvoiceRecord, makeInvoices } from './make-invoices';

/** Invoices that live in memory. What people change stays until the server stops. */
export function createDemoInvoiceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Invoice, InvoiceDraft> {
  const demo = connection.market(market);

  const settle = (item: InvoiceRecord, now: string): Invoice => {
    const total = item.lines.reduce(
      (sum, { price, quantity }) => sum + price.amount * quantity,
      0,
    );
    const net = total / (1 + item.taxRate / 100);
    return {
      ...item,
      orderName: item.orderId ? demo.nameOf('order', item.orderId) : undefined,
      net: demo.money(net),
      tax: demo.money(total - net),
      total: demo.money(total),
      paidAt: item.paidAt ?? (item.status === 'paid' ? now : undefined),
    };
  };
  const table = demo.tableOf(INVOICE_KIND, makeInvoices, settle);

  return demoSource<Invoice, InvoiceDraft, InvoiceRecord>({
    kind: INVOICE_KIND,
    table,
    begin: (draft, id, now) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'draft',
        number: `I-${10_400 + number}`,
        issuedAt: now,
        ...draft,
        id,
      };
    },
    settle,
  });
}
