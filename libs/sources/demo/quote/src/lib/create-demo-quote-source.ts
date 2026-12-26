import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Quote,
  QUOTE_KIND,
  QuoteDraft,
} from '@marketplace/entities/quote/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { QuoteRecord, makeQuotes } from './make-quotes';

/** Quotes that live in memory. What people change stays until the server stops. */
export function createDemoQuoteSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Quote, QuoteDraft> {
  const demo = connection.market(market);

  const settle = (item: QuoteRecord): Quote => ({
    ...item,
    customerName: demo.nameOf('user', item.customerId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
  });
  const table = demo.tableOf(QUOTE_KIND, makeQuotes, settle);

  return demoSource<Quote, QuoteDraft, QuoteRecord>({
    kind: QUOTE_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'requested',
      createdAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
