import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Market } from '@marketplace/entities/market/model';
import { MarketRepository } from './market-repository';

/** Loads markets for a page, and follows what is asked for. */
@Service()
export class MarketLoader extends KindLoader<Market> {
  protected readonly repository = inject(MarketRepository);
}
