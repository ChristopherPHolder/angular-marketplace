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
import { PriceList } from '@marketplace/entities/price-list/model';
import {
  PriceListRepositoryFake,
  priceListMother,
  providePriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface MarkdownsSeed {
  readonly priceLists?: readonly PriceList[];
  readonly plans?: readonly Plan[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideMarkdownsFakes({ priceLists: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PriceListRepositoryFake).refuse(500)`.
 */
export function provideMarkdownsFakes(
  seed: MarkdownsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['planning.markdowns.view', 'planning.markdowns.manage'],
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
    providePriceListRepositoryFake(),
    providePlanRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PriceListRepositoryFake).setPriceLists(
        seed.priceLists ?? priceListMother.list(5),
      );
      inject(PlanRepositoryFake).setPlans(seed.plans ?? planMother.list(5));
    }),
  ]);
}
