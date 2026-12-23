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
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';
import { Plan } from '@marketplace/entities/plan/model';
import {
  PlanRepositoryFake,
  planMother,
  providePlanRepositoryFake,
} from '@marketplace/entities/plan/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface AssortmentSeed {
  readonly items?: readonly Item[];
  readonly plans?: readonly Plan[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideAssortmentFakes({ items: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ItemRepositoryFake).refuse(500)`.
 */
export function provideAssortmentFakes(
  seed: AssortmentSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'merchandising.assortment.view',
        'merchandising.assortment.manage',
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
    provideItemRepositoryFake(),
    providePlanRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
    }),
  ]);
}
