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
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { SyncRun } from '@marketplace/entities/sync-run/model';
import {
  SyncRunRepositoryFake,
  provideSyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface FeedsSeed {
  readonly sourceConnections?: readonly SourceConnection[];
  readonly syncRuns?: readonly SyncRun[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideFeedsFakes({ sourceConnections: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SourceConnectionRepositoryFake).refuse(500)`.
 */
export function provideFeedsFakes(seed: FeedsSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['catalog-ops.feeds.view', 'catalog-ops.feeds.manage'],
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
    provideSourceConnectionRepositoryFake(),
    provideSyncRunRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SourceConnectionRepositoryFake).setSourceConnections(
        seed.sourceConnections ?? sourceConnectionMother.list(5),
      );
      inject(SyncRunRepositoryFake).setSyncRuns(
        seed.syncRuns ?? syncRunMother.list(5),
      );
    }),
  ]);
}
