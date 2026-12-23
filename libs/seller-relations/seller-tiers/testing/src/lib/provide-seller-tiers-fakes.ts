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
import { Plan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SellerTiersSeed {
  readonly plans?: readonly Plan[];
  readonly metrics?: readonly Metric[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSellerTiersFakes({ plans: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PlanRepositoryFake).refuse(500)`.
 */
export function provideSellerTiersFakes(
  seed: SellerTiersSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'seller-relations.seller-tiers.view',
        'seller-relations.seller-tiers.manage',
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
    providePlanRepositoryFake(),
    provideMetricRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
    }),
  ]);
}
