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
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import { Market } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
  provideMarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HealthSeed {
  readonly metrics?: readonly Metric[];
  readonly markets?: readonly Market[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHealthFakes({ metrics: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MetricRepositoryFake).refuse(500)`.
 */
export function provideHealthFakes(
  seed: HealthSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['analytics.health.view', 'analytics.health.manage'],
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
    provideMarketRepositoryFake(),
    provideOrderRepositoryFake(),
    provideCategoryRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
      inject(MarketRepositoryFake).setMarkets(
        seed.markets ?? marketMother.list(5),
      );
    }),
  ]);
}
