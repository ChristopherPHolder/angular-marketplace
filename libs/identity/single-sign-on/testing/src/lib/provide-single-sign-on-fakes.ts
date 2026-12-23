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
import { SourceConnection } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SingleSignOnSeed {
  readonly sourceConnections?: readonly SourceConnection[];
  readonly companies?: readonly Company[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSingleSignOnFakes({ sourceConnections: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SourceConnectionRepositoryFake).refuse(500)`.
 */
export function provideSingleSignOnFakes(
  seed: SingleSignOnSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'identity.single-sign-on.view',
        'identity.single-sign-on.manage',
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
    provideSourceConnectionRepositoryFake(),
    provideCompanyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SourceConnectionRepositoryFake).setSourceConnections(
        seed.sourceConnections ?? sourceConnectionMother.list(5),
      );
      inject(CompanyRepositoryFake).setCompanies(
        seed.companies ?? companyMother.list(5),
      );
    }),
  ]);
}
