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
import { Role } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  provideRoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RoleCatalogSeed {
  readonly roles?: readonly Role[];
  readonly policies?: readonly Policy[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRoleCatalogFakes({ roles: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RoleRepositoryFake).refuse(500)`.
 */
export function provideRoleCatalogFakes(
  seed: RoleCatalogSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'identity.role-catalog.view',
        'identity.role-catalog.manage',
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
    provideRoleRepositoryFake(),
    providePolicyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RoleRepositoryFake).setRoles(seed.roles ?? roleMother.list(5));
      inject(PolicyRepositoryFake).setPolicies(
        seed.policies ?? policyMother.list(5),
      );
    }),
  ]);
}
