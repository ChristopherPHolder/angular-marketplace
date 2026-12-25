import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { MarketRepository } from '@marketplace/entities/market/data-access';
import {
  Market,
  MarketDraft,
  MARKET_KIND,
} from '@marketplace/entities/market/model';
import { marketMother } from './market.mother';

/** Keeps markets in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class MarketRepositoryFake extends KindRepositoryFake<
  Market,
  MarketDraft
> {
  readonly kind = MARKET_KIND;
  protected readonly mother = marketMother;
}

export function provideMarketRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MarketRepositoryFake,
    { provide: MarketRepository, useExisting: MarketRepositoryFake },
  ]);
}
