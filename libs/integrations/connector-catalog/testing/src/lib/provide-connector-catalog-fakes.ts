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
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ConnectorCatalogSeed {
  readonly apps?: readonly App[];
  readonly sourceConnections?: readonly SourceConnection[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideConnectorCatalogFakes({ apps: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AppRepositoryFake).refuse(500)`.
 */
export function provideConnectorCatalogFakes(
  seed: ConnectorCatalogSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'integrations.connector-catalog.view',
        'integrations.connector-catalog.manage',
      ],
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
    provideAppRepositoryFake(),
    provideSourceConnectionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AppRepositoryFake).setApps(seed.apps ?? appMother.list(5));
      inject(SourceConnectionRepositoryFake).setSourceConnections(
        seed.sourceConnections ?? sourceConnectionMother.list(5),
      );
    }),
  ]);
}
