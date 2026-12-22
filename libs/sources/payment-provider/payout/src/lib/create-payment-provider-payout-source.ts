import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { PayoutSource } from '@marketplace/entities/payout/contract';
import { selectPayouts } from '@marketplace/entities/payout/model';
import {
  PaymentProviderConnection,
  toOwnId,
} from '@marketplace/sources/payment-provider/connection';
import { fromPayout, toPayout } from './to-payout';

/** Payouts from the payment provider. */
export function createPaymentProviderPayoutSource(
  market: MarketConfiguration,
  connection: PaymentProviderConnection,
): PayoutSource {
  const account = connection.account(market);
  return {
    cannot: ['change', 'remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectPayouts((await account.all('transfers')).map(toPayout), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('transfers', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toPayout);
    },
    create: async (draft) =>
      toPayout(await account.create('transfers', fromPayout(draft))),
    change: () => refuse('change'),
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} payouts in the payment provider from here`,
  );
}
