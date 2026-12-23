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
import { Requisition } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BuyerIntakeSeed {
  readonly requisitions?: readonly Requisition[];
  readonly forms?: readonly Form[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBuyerIntakeFakes({ requisitions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RequisitionRepositoryFake).refuse(500)`.
 */
export function provideBuyerIntakeFakes(
  seed: BuyerIntakeSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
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
    provideRequisitionRepositoryFake(),
    provideFormRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RequisitionRepositoryFake).setRequisitions(
        seed.requisitions ?? requisitionMother.list(5),
      );
      inject(FormRepositoryFake).setForms(seed.forms ?? formMother.list(5));
    }),
  ]);
}
