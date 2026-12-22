import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { QuoteSource } from '@marketplace/entities/quote/contract';
import {
  Quote,
  QuoteDraft,
  canQuoteBecome,
  quoteTitle,
  selectQuotes,
} from '@marketplace/entities/quote/model';

import { QuoteRecord, makeQuotes } from './make-quotes';

/** Quotes that live in memory. What people change stays until the server stops. */
export function createDemoQuoteSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): QuoteSource {
  const demo = connection.market(market);

  const settle = (item: QuoteRecord): Quote => ({
    ...item,
    customerName: demo.nameOf('user', item.customerId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
  });
  const table = demo.table<Quote>('quote', quoteTitle, (start, chance) =>
    makeQuotes(start, chance).map(settle),
  );

  return demoSource<Quote, QuoteDraft, QuoteRecord>({
    label: 'quote',
    table,
    select: selectQuotes,
    begin: (draft, id) => ({
      status: 'requested',
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canQuoteBecome,
  });
}
