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
import { Case } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SupportAccessSeed {
  readonly users?: readonly User[];
  readonly cases?: readonly Case[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSupportAccessFakes({ users: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(UserRepositoryFake).refuse(500)`.
 */
export function provideSupportAccessFakes(
  seed: SupportAccessSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'operations.support-access.view',
        'operations.support-access.manage',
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
    provideUserRepositoryFake(),
    provideCaseRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(UserRepositoryFake).setUsers(seed.users ?? userMother.list(5));
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
    }),
  ]);
}
