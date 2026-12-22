import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { PayoutSource } from '@marketplace/entities/payout/contract';
import { selectPayouts } from '@marketplace/entities/payout/model';
import {
  FinanceProviderConnection,
  toOwnId,
} from '@marketplace/sources/finance-provider/connection';
import { toPayout } from './to-payout';

/** Payouts from the finance provider. */
export function createFinanceProviderPayoutSource(
  market: MarketConfiguration,
  connection: FinanceProviderConnection,
): PayoutSource {
  const account = connection.account(market);
  return {
    cannot: ['create', 'change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectPayouts((await account.all('advances')).map(toPayout), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('advances', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toPayout);
    },
    create: () => refuse('make'),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} payouts in the finance provider from here`,
  );
}
