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
import { Claim } from '@marketplace/entities/claim/model';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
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
export interface ReturnsReceivedSeed {
  readonly orders?: readonly Order[];
  readonly claims?: readonly Claim[];
  readonly shipments?: readonly Shipment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideReturnsReceivedFakes({ orders: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(OrderRepositoryFake).refuse(500)`.
 */
export function provideReturnsReceivedFakes(
  seed: ReturnsReceivedSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'selling.returns-received.view',
        'selling.returns-received.manage',
      ],
    }),
    provideApiClientFake(),
    provideActionsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideOrderRepositoryFake(),
    provideClaimRepositoryFake(),
    provideShipmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(OrderRepositoryFake).set(seed.orders ?? orderMother.list(5));
      inject(ClaimRepositoryFake).set(seed.claims ?? claimMother.list(5));
      inject(ShipmentRepositoryFake).set(
        seed.shipments ?? shipmentMother.list(5),
      );
    }),
  ]);
}
