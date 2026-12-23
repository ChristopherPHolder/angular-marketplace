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
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { Report } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  provideReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TransparencySeed {
  readonly reports?: readonly Report[];
  readonly metrics?: readonly Metric[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTransparencyFakes({ reports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ReportRepositoryFake).refuse(500)`.
 */
export function provideTransparencyFakes(
  seed: TransparencySeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'trust-safety.transparency.view',
        'trust-safety.transparency.manage',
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
    provideReportRepositoryFake(),
    provideMetricRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ReportRepositoryFake).setReports(
        seed.reports ?? reportMother.list(5),
      );
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
    }),
  ]);
}
