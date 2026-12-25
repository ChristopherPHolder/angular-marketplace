import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Quote,
  QUOTE_KIND,
  QuoteDraft,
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
): DataSource<Quote, QuoteDraft> {
  return providerSource({
    kind: QUOTE_KIND,
    account: connection.account(market),
    resource: 'rates',
    toOwnId,
    toOurs: toQuote,
    toTheirs: fromQuote,
    cannot: ['remove'],
  });
}
