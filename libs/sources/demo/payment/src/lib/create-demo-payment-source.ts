import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Payment,
  PAYMENT_KIND,
  PaymentDraft,
} from '@marketplace/entities/payment/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { PaymentRecord, makePayments } from './make-payments';

/** Payments that live in memory. What people change stays until the server stops. */
export function createDemoPaymentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Payment, PaymentDraft> {
  const demo = connection.market(market);

  const settle = (item: PaymentRecord): Payment => ({
    ...item,
    orderName: item.orderId ? demo.nameOf('order', item.orderId) : undefined,
    payerName: demo.nameOf('user', item.payerId),
    settledAt:
      item.settledAt ?? (item.status === 'paid' ? demo.at(0) : undefined),
    refunded: item.status === 'refunded' ? item.amount : item.refunded,
  });
  const table = demo.tableOf(PAYMENT_KIND, makePayments, settle);

  return demoSource<Payment, PaymentDraft, PaymentRecord>({
    kind: PAYMENT_KIND,
    table,
    begin: (draft, id) => {
      const number = Number(id.slice('demo:'.length));
      return {
        status: 'pending',
        reference: `P-${10_400 + number}`,
        risk: 4,
        createdAt: demo.at(0),
        ...draft,
        id,
      };
    },
    settle,
  });
}
