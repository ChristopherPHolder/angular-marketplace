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
import { Budget } from '@marketplace/entities/budget/model';
import {
  BudgetRepositoryFake,
  budgetMother,
  provideBudgetRepositoryFake,
} from '@marketplace/entities/budget/testing';
import { provideCompanyRepositoryFake } from '@marketplace/entities/company/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Requisition } from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  provideRequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ApprovalsSeed {
  readonly requisitions?: readonly Requisition[];
  readonly budgets?: readonly Budget[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideApprovalsFakes({ requisitions: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(RequisitionRepositoryFake).refuse(500)`.
 */
export function provideApprovalsFakes(
  seed: ApprovalsSeed = {},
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
    provideBudgetRepositoryFake(),
    provideListingRepositoryFake(),
    provideCompanyRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(RequisitionRepositoryFake).setRequisitions(
        seed.requisitions ?? requisitionMother.list(5),
      );
      inject(BudgetRepositoryFake).setBudgets(
        seed.budgets ?? budgetMother.list(5),
      );
    }),
  ]);
}
