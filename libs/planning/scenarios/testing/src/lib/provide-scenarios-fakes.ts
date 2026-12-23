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
import { Experiment } from '@marketplace/entities/experiment/model';
import {
  ExperimentRepositoryFake,
  experimentMother,
  provideExperimentRepositoryFake,
} from '@marketplace/entities/experiment/testing';
import { Plan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ScenariosSeed {
  readonly experiments?: readonly Experiment[];
  readonly plans?: readonly Plan[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideScenariosFakes({ experiments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ExperimentRepositoryFake).refuse(500)`.
 */
export function provideScenariosFakes(
  seed: ScenariosSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['planning.scenarios.view', 'planning.scenarios.manage'],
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
    provideExperimentRepositoryFake(),
    providePlanRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ExperimentRepositoryFake).setExperiments(
        seed.experiments ?? experimentMother.list(5),
      );
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
    }),
  ]);
}
