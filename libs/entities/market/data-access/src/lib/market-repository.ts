import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Market,
  MarketDraft,
  MARKET_KIND,
} from '@marketplace/entities/market/model';

/** The markets of the current market, from our own backend. */
@Service()
export class MarketRepository extends KindRepository<Market, MarketDraft> {
  readonly kind = MARKET_KIND;
}
