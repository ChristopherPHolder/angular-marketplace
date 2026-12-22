import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HistorySeed {
  readonly orders?: readonly Order[];
  readonly listings?: readonly Listing[];
  /** What the market switched on. */
  readonly modules?: readonly string[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHistoryFakes({ orders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function provideHistoryFakes(
  seed: HistorySeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({
      market: 'wheels',
      name: 'Wheels',
      modules: seed.modules ?? ['orders/history'],
    }),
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
    provideActionsFake(),
    provideListingRepositoryFake(),
    provideOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
    }),
  ]);
}
