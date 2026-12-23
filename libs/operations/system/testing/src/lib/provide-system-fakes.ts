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
import { Market } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
  provideMarketRepositoryFake,
} from '@marketplace/entities/market/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SystemSeed {
  readonly markets?: readonly Market[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSystemFakes({ markets: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MarketRepositoryFake).refuse(500)`.
 */
export function provideSystemFakes(
  seed: SystemSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['operations.system.view', 'operations.system.manage'],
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
    provideMarketRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MarketRepositoryFake).setMarkets(
        seed.markets ?? marketMother.list(5),
      );
    }),
  ]);
}
