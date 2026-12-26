import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Bid } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  provideBidRepositoryFake,
} from '@marketplace/entities/bid/testing';
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface OverviewSeed {
  readonly orders?: readonly Order[];
  readonly claims?: readonly Claim[];
  readonly shipments?: readonly Shipment[];
  readonly bids?: readonly Bid[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideOverviewFakes({ orders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function provideOverviewFakes(
  seed: OverviewSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideApiClientFake(),
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideOrderRepositoryFake(),
    provideClaimRepositoryFake(),
    provideShipmentRepositoryFake(),
    provideBidRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(OrderRepositoryFake).set(seed.orders ?? orderMother.list(5));
      inject(ClaimRepositoryFake).set(seed.claims ?? claimMother.list(5));
      inject(BidRepositoryFake).set(seed.bids ?? []);
      inject(ShipmentRepositoryFake).set(
        seed.shipments ?? shipmentMother.list(5),
      );
    }),
  ]);
}
