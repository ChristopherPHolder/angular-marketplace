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
import { Consignment } from '@marketplace/entities/consignment/model';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
  provideConsignmentRepositoryFake,
} from '@marketplace/entities/consignment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ConsignedStockSeed {
  readonly consignments?: readonly Consignment[];
  readonly companies?: readonly Company[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideConsignedStockFakes({ consignments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ConsignmentRepositoryFake).refuse(500)`.
 */
export function provideConsignedStockFakes(
  seed: ConsignedStockSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'wholesale.consigned-stock.view',
        'wholesale.consigned-stock.manage',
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
    provideConsignmentRepositoryFake(),
    provideCompanyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ConsignmentRepositoryFake).setConsignments(
        seed.consignments ?? consignmentMother.list(5),
      );
      inject(CompanyRepositoryFake).setCompanies(
        seed.companies ?? companyMother.list(5),
      );
    }),
  ]);
}
