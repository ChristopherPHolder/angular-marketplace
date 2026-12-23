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
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TrackingSeed {
  readonly shipments?: readonly Shipment[];
  readonly notifications?: readonly Notification[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTrackingFakes({ notifications: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ShipmentRepositoryFake).refuse(500)`.
 */
export function provideTrackingFakes(
  seed: TrackingSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'shipping-desk.tracking.view',
        'shipping-desk.tracking.manage',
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
    provideShipmentRepositoryFake(),
    provideNotificationRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ShipmentRepositoryFake).setShipments(
        seed.shipments ?? shipmentMother.list(5),
      );
      inject(NotificationRepositoryFake).setNotifications(
        seed.notifications ?? notificationMother.list(5),
      );
    }),
  ]);
}
