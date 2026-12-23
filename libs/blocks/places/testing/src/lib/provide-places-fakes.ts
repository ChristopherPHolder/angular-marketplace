import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Store } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PlacesSeed {
  readonly stores?: readonly Store[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePlacesFakes({ stores: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StoreRepositoryFake).refuse(500)`.
 */
export function providePlacesFakes(
  seed: PlacesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideStoreRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StoreRepositoryFake).setStores(seed.stores ?? storeMother.list(5));
    }),
  ]);
}
