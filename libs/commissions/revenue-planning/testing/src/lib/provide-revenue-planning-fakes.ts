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
import { Goal } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
  provideGoalRepositoryFake,
} from '@marketplace/entities/goal/testing';
import { Metric } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
  provideMetricRepositoryFake,
} from '@marketplace/entities/metric/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RevenuePlanningSeed {
  readonly goals?: readonly Goal[];
  readonly metrics?: readonly Metric[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRevenuePlanningFakes({ goals: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(GoalRepositoryFake).refuse(500)`.
 */
export function provideRevenuePlanningFakes(
  seed: RevenuePlanningSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'commissions.revenue-planning.view',
        'commissions.revenue-planning.manage',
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
    provideGoalRepositoryFake(),
    provideMetricRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(GoalRepositoryFake).setGoals(seed.goals ?? goalMother.list(5));
      inject(MetricRepositoryFake).setMetrics(
        seed.metrics ?? metricMother.list(5),
      );
    }),
  ]);
}
