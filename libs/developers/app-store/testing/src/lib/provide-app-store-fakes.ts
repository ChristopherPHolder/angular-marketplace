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
import { InstalledApp } from '@marketplace/entities/installed-app/model';
import {
  InstalledAppRepositoryFake,
  installedAppMother,
  provideInstalledAppRepositoryFake,
} from '@marketplace/entities/installed-app/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AppStoreSeed {
  readonly apps?: readonly App[];
  readonly installedApps?: readonly InstalledApp[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAppStoreFakes({ apps: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AppRepositoryFake).refuse(500)`.
 */
export function provideAppStoreFakes(
  seed: AppStoreSeed = {},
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
    provideInstalledAppRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AppRepositoryFake).setApps(seed.apps ?? appMother.list(5));
      inject(InstalledAppRepositoryFake).setInstalledApps(
        seed.installedApps ?? installedAppMother.list(5),
      );
    }),
  ]);
}
