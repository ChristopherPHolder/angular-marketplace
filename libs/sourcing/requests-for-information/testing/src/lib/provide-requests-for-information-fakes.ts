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
import { Form } from '@marketplace/entities/form/model';
import {
  FormRepositoryFake,
  formMother,
  provideFormRepositoryFake,
} from '@marketplace/entities/form/testing';
import { Supplier } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RequestsForInformationSeed {
  readonly forms?: readonly Form[];
  readonly suppliers?: readonly Supplier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRequestsForInformationFakes({ forms: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(FormRepositoryFake).refuse(500)`.
 */
export function provideRequestsForInformationFakes(
  seed: RequestsForInformationSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'sourcing.requests-for-information.view',
        'sourcing.requests-for-information.manage',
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
    provideFormRepositoryFake(),
    provideSupplierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(FormRepositoryFake).setForms(seed.forms ?? formMother.list(5));
      inject(SupplierRepositoryFake).setSuppliers(
        seed.suppliers ?? supplierMother.list(5),
      );
    }),
  ]);
}
