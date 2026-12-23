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
import { Store } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ComparisonSeed {
  readonly metrics?: readonly Metric[];
  readonly stores?: readonly Store[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideComparisonFakes({ metrics: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MetricRepositoryFake).refuse(500)`.
 */
export function provideComparisonFakes(
  seed: ComparisonSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['stores.comparison.view', 'stores.comparison.manage'],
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
    provideMetricRepositoryFake(),
    provideStoreRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
      inject(StoreRepositoryFake).setStores(seed.stores ?? storeMother.list(5));
    }),
  ]);
}
