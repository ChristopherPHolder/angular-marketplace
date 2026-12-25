import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Payment,
  PAYMENT_KIND,
  PaymentDraft,
} from '@marketplace/entities/payment/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromPayment, toPayment } from './to-payment';

/** Payments from the payment provider. */
export function createPaymentProviderPaymentSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): DataSource<Payment, PaymentDraft> {
  return providerSource({
    kind: PAYMENT_KIND,
    account: connection.account(market),
    resource: 'charges',
    toOwnId,
    toOurs: toPayment,
    toTheirs: fromPayment,
    cannot: ['remove'],
  });
}
