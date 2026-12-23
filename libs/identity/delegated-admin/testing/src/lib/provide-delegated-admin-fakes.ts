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
import { Company } from '@marketplace/entities/company/model';
import {
  CompanyRepositoryFake,
  companyMother,
  provideCompanyRepositoryFake,
} from '@marketplace/entities/company/testing';
import { Role } from '@marketplace/entities/role/model';
import {
  RoleRepositoryFake,
  provideRoleRepositoryFake,
  roleMother,
} from '@marketplace/entities/role/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface DelegatedAdminSeed {
  readonly companies?: readonly Company[];
  readonly roles?: readonly Role[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideDelegatedAdminFakes({ companies: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CompanyRepositoryFake).refuse(500)`.
 */
export function provideDelegatedAdminFakes(
  seed: DelegatedAdminSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'identity.delegated-admin.view',
        'identity.delegated-admin.manage',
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
    provideCompanyRepositoryFake(),
    provideRoleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CompanyRepositoryFake).setCompanies(
        seed.companies ?? companyMother.list(5),
      );
      inject(RoleRepositoryFake).setRoles(seed.roles ?? roleMother.list(5));
    }),
  ]);
}
