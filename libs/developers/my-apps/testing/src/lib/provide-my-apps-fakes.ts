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
import { App } from '@marketplace/entities/app/model';
import {
  AppRepositoryFake,
  appMother,
  provideAppRepositoryFake,
} from '@marketplace/entities/app/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface MyAppsSeed {
  readonly apps?: readonly App[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideMyAppsFakes({ apps: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AppRepositoryFake).refuse(500)`.
 */
export function provideMyAppsFakes(
  seed: MyAppsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideAppRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AppRepositoryFake).setApps(seed.apps ?? appMother.list(5));
    }),
  ]);
}
