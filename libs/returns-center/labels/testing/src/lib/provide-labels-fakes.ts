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
import { Carrier } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
  provideCarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  provideShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LabelsSeed {
  readonly shipments?: readonly Shipment[];
  readonly carriers?: readonly Carrier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLabelsFakes({ shipments: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ShipmentRepositoryFake).refuse(500)`.
 */
export function provideLabelsFakes(
  seed: LabelsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'returns-center.labels.view',
        'returns-center.labels.manage',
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
    provideCarrierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ShipmentRepositoryFake).setShipments(
        seed.shipments ?? shipmentMother.list(5),
      );
      inject(CarrierRepositoryFake).setCarriers(
        seed.carriers ?? carrierMother.list(5),
      );
    }),
  ]);
}
