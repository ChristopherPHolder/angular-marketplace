import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Payout,
  PAYOUT_KIND,
  PayoutDraft,
} from '@marketplace/entities/payout/model';
import {
  FinanceProviderConnection,
  toOwnId,
} from '@marketplace/sources/finance-provider/connection';
import { toPayout } from './to-payout';

/** Payouts from the finance provider. */
export function createFinanceProviderPayoutSource(
  market: MarketConfiguration,
  connection: FinanceProviderConnection,
): DataSource<Payout, PayoutDraft> {
  return readOnlySource({
    kind: PAYOUT_KIND,
    account: connection.account(market),
    resource: 'advances',
    toOwnId,
    toOurs: toPayout,
  });
}
