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
import { Policy } from '@marketplace/entities/policy/model';
import {
  PolicyRepositoryFake,
  policyMother,
  providePolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ConsentPreferencesSeed {
  readonly policies?: readonly Policy[];
  readonly users?: readonly User[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideConsentPreferencesFakes({ policies: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PolicyRepositoryFake).refuse(500)`.
 */
export function provideConsentPreferencesFakes(
  seed: ConsentPreferencesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'personalization.consent-preferences.view',
        'personalization.consent-preferences.manage',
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
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PolicyRepositoryFake).setPolicies(
        seed.policies ?? policyMother.list(5),
      );
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
    }),
  ]);
}
