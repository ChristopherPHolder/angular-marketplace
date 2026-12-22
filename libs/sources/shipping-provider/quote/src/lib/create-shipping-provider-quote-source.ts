import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { QuoteSource } from '@marketplace/entities/quote/contract';
import {
  canQuoteBecome,
  selectQuotes,
} from '@marketplace/entities/quote/model';
import {
  ShippingProviderConnection,
  toOwnId,
} from '@marketplace/sources/shipping-provider/connection';
import { fromQuote, toQuote } from './to-quote';

/** Quotes from the shipping provider. */
export function createShippingProviderQuoteSource(
  market: MarketConfiguration,
  connection: ShippingProviderConnection,
): QuoteSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectQuotes((await account.all('rates')).map(toQuote), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('rates', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toQuote);
    },
    create: async (draft) =>
      toQuote(await account.create('rates', fromQuote(draft))),
    async change(id, changes) {
      const theirs = await account.one('rates', toOwnId(id));
      if (!theirs) throw new ApiError(404, `There is no quote ${id}`);
      const before = toQuote(theirs);
      if (changes.status && !canQuoteBecome(before, changes.status)) {
        throw new ApiError(
          409,
          `This quote is ${before.status} and can't become ${changes.status}`,
        );
      }
      return toQuote(
        await account.change(
          'rates',
          theirs.id,
          fromQuote({ ...before, ...changes }),
        ),
      );
    },
    remove: () => refuse('remove'),
  };
}

async function refuse(what: string): Promise<never> {
  throw new ApiError(
    405,
    `Nobody can ${what} quotes in the shipping provider from here`,
  );
}
