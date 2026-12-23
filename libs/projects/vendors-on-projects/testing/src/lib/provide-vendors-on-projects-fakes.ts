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
import { Contract } from '@marketplace/entities/contract/model';
import {
  ContractRepositoryFake,
  contractMother,
  provideContractRepositoryFake,
} from '@marketplace/entities/contract/testing';
import { Supplier } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface VendorsOnProjectsSeed {
  readonly suppliers?: readonly Supplier[];
  readonly contracts?: readonly Contract[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideVendorsOnProjectsFakes({ suppliers: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SupplierRepositoryFake).refuse(500)`.
 */
export function provideVendorsOnProjectsFakes(
  seed: VendorsOnProjectsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'projects.vendors-on-projects.view',
        'projects.vendors-on-projects.manage',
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
    provideSupplierRepositoryFake(),
    provideContractRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SupplierRepositoryFake).setSuppliers(
        seed.suppliers ?? supplierMother.list(5),
      );
      inject(ContractRepositoryFake).setContracts(
        seed.contracts ?? contractMother.list(5),
      );
    }),
  ]);
}
