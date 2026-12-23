import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Store } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LocationsSeed {
  readonly stores?: readonly Store[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLocationsFakes({ stores: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StoreRepositoryFake).refuse(500)`.
 */
export function provideLocationsFakes(
  seed: LocationsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideStoreRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StoreRepositoryFake).setStores(seed.stores ?? storeMother.list(5));
    }),
  ]);
}
