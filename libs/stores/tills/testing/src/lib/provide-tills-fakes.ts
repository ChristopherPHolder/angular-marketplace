import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { Till } from '@marketplace/entities/till/model';
import {
  TillRepositoryFake,
  provideTillRepositoryFake,
  tillMother,
} from '@marketplace/entities/till/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TillsSeed {
  readonly tills?: readonly Till[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTillsFakes({ tills: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(TillRepositoryFake).refuse(500)`.
 */
export function provideTillsFakes(seed: TillsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['stores.tills.view', 'stores.tills.manage'],
    }),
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
    provideTillRepositoryFake(),
    provideStoreRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(TillRepositoryFake).setTills(seed.tills ?? tillMother.list(5));
    }),
  ]);
}
