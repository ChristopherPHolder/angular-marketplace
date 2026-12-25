import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Quote,
  QUOTE_KIND,
  QuoteDraft,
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
): DataSource<Quote, QuoteDraft> {
  return providerSource({
    kind: QUOTE_KIND,
    account: connection.account(market),
    resource: 'proposals',
    toOwnId,
    toOurs: toQuote,
    toTheirs: fromQuote,
    cannot: ['remove'],
  });
}
