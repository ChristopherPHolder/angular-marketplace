import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Address } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
  provideAddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { Bid } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  provideBidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  provideOfferRepositoryFake,
} from '@marketplace/entities/offer/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface CheckoutSeed {
  readonly orders?: readonly Order[];
  readonly addresses?: readonly Address[];
  readonly listings?: readonly Listing[];
  readonly offers?: readonly Offer[];
  readonly bids?: readonly Bid[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideCheckoutFakes({ orders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function provideCheckoutFakes(
  seed: CheckoutSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideBrowserStorageFake(),
    provideOrderRepositoryFake(),
    provideAddressRepositoryFake(),
    provideListingRepositoryFake(),
    provideOfferRepositoryFake(),
    provideBidRepositoryFake(),
    providePaymentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(OrderRepositoryFake).set(seed.orders ?? orderMother.list(5));
      inject(AddressRepositoryFake).set(
        seed.addresses ?? addressMother.list(5),
      );
      inject(ListingRepositoryFake).set(seed.listings ?? listingMother.list(5));
      inject(OfferRepositoryFake).set(seed.offers ?? []);
      inject(BidRepositoryFake).set(seed.bids ?? []);
    }),
  ]);
}
