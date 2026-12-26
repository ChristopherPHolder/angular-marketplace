import { KindViews } from '@marketplace/core/kinds/util';
import { Market, MARKET_KIND } from '@marketplace/entities/market/model';
import { MarketHighlight } from './market-highlight/market-highlight';

/** What only markets have, for the views and pages that all kinds share. */
export const MARKET_VIEWS: KindViews<Market> = {
  kind: MARKET_KIND,
  highlight: MarketHighlight,
};
