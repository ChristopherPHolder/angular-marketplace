import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { QuoteSource } from '@marketplace/entities/quote/contract';
import {
  canQuoteBecome,
  selectQuotes,
} from '@marketplace/entities/quote/model';
import {
  FinanceProviderConnection,
  toOwnId,
} from '@marketplace/sources/finance-provider/connection';
import { fromQuote, toQuote } from './to-quote';

/** Quotes from the finance provider. They have to keep what they offered. */
export function createFinanceProviderQuoteSource(
  market: MarketConfiguration,
  connection: FinanceProviderConnection,
): QuoteSource {
  const account = connection.account(market);
  return {
    cannot: ['remove'],
    // They can't search or sort by our terms, so we take all and choose here.
    list: async (request) =>
      selectQuotes((await account.all('proposals')).map(toQuote), request),
    async find(ids) {
      const found = await Promise.all(
        ids.map((id) => account.one('proposals', toOwnId(id))),
      );
      return found.filter((one) => one !== undefined).map(toQuote);
    },
    create: async (draft) =>
      toQuote(await account.create('proposals', fromQuote(draft))),
    async change(id, changes) {
      const theirs = await account.one('proposals', toOwnId(id));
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
          'proposals',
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
    `Nobody can ${what} quotes in the finance provider from here`,
  );
}
