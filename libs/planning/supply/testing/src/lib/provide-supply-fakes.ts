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
import { Plan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  providePurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SupplySeed {
  readonly purchaseOrders?: readonly PurchaseOrder[];
  readonly plans?: readonly Plan[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSupplyFakes({ purchaseOrders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PurchaseOrderRepositoryFake).refuse(500)`.
 */
export function provideSupplyFakes(
  seed: SupplySeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['planning.supply.view', 'planning.supply.manage'],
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
    providePurchaseOrderRepositoryFake(),
    providePlanRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PurchaseOrderRepositoryFake).setPurchaseOrders(
        seed.purchaseOrders ?? purchaseOrderMother.list(5),
      );
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
    }),
  ]);
}
