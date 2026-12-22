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
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RevenueSeed {
  readonly metrics?: readonly Metric[];
  readonly orders?: readonly Order[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRevenueFakes({ metrics: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MetricRepositoryFake).refuse(500)`.
 */
export function provideRevenueFakes(
  seed: RevenueSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['insights.revenue.view', 'insights.revenue.manage'],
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
    provideOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
    }),
  ]);
}
