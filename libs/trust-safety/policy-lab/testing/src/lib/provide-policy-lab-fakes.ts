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
import { Policy } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PolicyLabSeed {
  readonly policies?: readonly Policy[];
  readonly experiments?: readonly Experiment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePolicyLabFakes({ policies: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PolicyRepositoryFake).refuse(500)`.
 */
export function providePolicyLabFakes(
  seed: PolicyLabSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'trust-safety.policy-lab.view',
        'trust-safety.policy-lab.manage',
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
    providePolicyRepositoryFake(),
    provideExperimentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PolicyRepositoryFake).setPolicies(
        seed.policies ?? policyMother.list(5),
      );
      inject(ExperimentRepositoryFake).setExperiments(
        seed.experiments ?? experimentMother.list(5),
      );
    }),
  ]);
}
