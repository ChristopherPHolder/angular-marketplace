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
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { Season } from '@marketplace/entities/season/model';
import {
  SeasonRepositoryFake,
  provideSeasonRepositoryFake,
  seasonMother,
} from '@marketplace/entities/season/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PreSeasonSeed {
  readonly orders?: readonly Order[];
  readonly seasons?: readonly Season[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePreSeasonFakes({ orders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function providePreSeasonFakes(
  seed: PreSeasonSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['wholesale.pre-season.view', 'wholesale.pre-season.manage'],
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
    provideOrderRepositoryFake(),
    provideSeasonRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
      inject(SeasonRepositoryFake).setSeasons(
        seed.seasons ?? seasonMother.list(5),
      );
    }),
  ]);
}
