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
import { Report } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DataSourcesSeed {
  readonly sourceConnections?: readonly SourceConnection[];
  readonly reports?: readonly Report[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDataSourcesFakes({ sourceConnections: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SourceConnectionRepositoryFake).refuse(500)`.
 */
export function provideDataSourcesFakes(
  seed: DataSourcesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'reporting.data-sources.view',
        'reporting.data-sources.manage',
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
    provideSourceConnectionRepositoryFake(),
    provideReportRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SourceConnectionRepositoryFake).setSourceConnections(
        seed.sourceConnections ?? sourceConnectionMother.list(5),
      );
      inject(ReportRepositoryFake).setReports(
        seed.reports ?? reportMother.list(5),
      );
    }),
  ]);
}
