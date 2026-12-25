import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Claim,
  CLAIM_KIND,
  ClaimDraft,
} from '@marketplace/entities/claim/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromClaim, toClaim } from './to-claim';

/** Claims from the payment provider. */
export function createPaymentProviderClaimSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): DataSource<Claim, ClaimDraft> {
  return providerSource({
    kind: CLAIM_KIND,
    account: connection.account(market),
    resource: 'disputes',
    toOwnId,
    toOurs: toClaim,
    toTheirs: fromClaim,
    cannot: ['create', 'remove'],
  });
}
