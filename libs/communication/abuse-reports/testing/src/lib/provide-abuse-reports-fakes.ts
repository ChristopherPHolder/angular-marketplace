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
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AbuseReportsSeed {
  readonly abuseReports?: readonly AbuseReport[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAbuseReportsFakes({ abuseReports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AbuseReportRepositoryFake).refuse(500)`.
 */
export function provideAbuseReportsFakes(
  seed: AbuseReportsSeed = {},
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
    provideAbuseReportRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AbuseReportRepositoryFake).setAbuseReports(
        seed.abuseReports ?? abuseReportMother.list(5),
      );
    }),
  ]);
}
