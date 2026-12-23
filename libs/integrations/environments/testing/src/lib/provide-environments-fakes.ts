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
import { Release } from '@marketplace/entities/release/model';
import {
  ReleaseRepositoryFake,
  provideReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface EnvironmentsSeed {
  readonly releases?: readonly Release[];
  readonly sourceConnections?: readonly SourceConnection[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideEnvironmentsFakes({ releases: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReleaseRepositoryFake).refuse(500)`.
 */
export function provideEnvironmentsFakes(
  seed: EnvironmentsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'integrations.environments.view',
        'integrations.environments.manage',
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
    provideReleaseRepositoryFake(),
    provideSourceConnectionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReleaseRepositoryFake).setReleases(
        seed.releases ?? releaseMother.list(5),
      );
      inject(SourceConnectionRepositoryFake).setSourceConnections(
        seed.sourceConnections ?? sourceConnectionMother.list(5),
      );
    }),
  ]);
}
