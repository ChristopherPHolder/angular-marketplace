import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { InvoiceSource } from '@marketplace/entities/invoice/contract';
import {
  Invoice,
  InvoiceDraft,
  canInvoiceBecome,
  invoiceTitle,
  selectInvoices,
} from '@marketplace/entities/invoice/model';

import { InvoiceRecord, makeInvoices } from './make-invoices';

/** Invoices that live in memory. What people change stays until the server stops. */
export function createDemoInvoiceSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): InvoiceSource {
  const demo = connection.market(market);

  const settle = (item: InvoiceRecord): Invoice => {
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
      paidAt: item.paidAt ?? (item.status === 'paid' ? demo.at(0) : undefined),
    };
  };
  const table = demo.table<Invoice>('invoice', invoiceTitle, (start) =>
    makeInvoices(start).map(settle),
  );

  return demoSource<Invoice, InvoiceDraft, InvoiceRecord>({
    label: 'invoice',
    table,
    select: selectInvoices,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'draft',
        number: `I-${10_400 + number}`,
        issuedAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,

    canBecome: canInvoiceBecome,
  });
}
