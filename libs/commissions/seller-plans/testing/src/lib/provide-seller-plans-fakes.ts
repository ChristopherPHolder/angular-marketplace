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
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SellerPlansSeed {
  readonly plans?: readonly Plan[];
  readonly sellers?: readonly Seller[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSellerPlansFakes({ plans: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PlanRepositoryFake).refuse(500)`.
 */
export function provideSellerPlansFakes(
  seed: SellerPlansSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'commissions.seller-plans.view',
        'commissions.seller-plans.manage',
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
    providePlanRepositoryFake(),
    provideSellerRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
      inject(SellerRepositoryFake).setSellers(
        seed.sellers ?? sellerMother.list(5),
      );
    }),
  ]);
}
