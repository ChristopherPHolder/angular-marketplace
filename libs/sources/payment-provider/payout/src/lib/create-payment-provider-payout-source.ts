import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Payout,
  PAYOUT_KIND,
  PayoutDraft,
} from '@marketplace/entities/payout/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromPayout, toPayout } from './to-payout';

/** Payouts from the payment provider. */
export function createPaymentProviderPayoutSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): DataSource<Payout, PayoutDraft> {
  return providerSource({
    kind: PAYOUT_KIND,
    account: connection.account(market),
    resource: 'transfers',
    toOwnId,
    toOurs: toPayout,
    toTheirs: fromPayout,
    cannot: ['change', 'remove'],
  });
}
