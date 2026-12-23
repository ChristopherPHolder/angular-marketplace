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
import { Address } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
  provideAddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { Store } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  provideStoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface PickupNetworkSeed {
  readonly stores?: readonly Store[];
  readonly addresses?: readonly Address[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [providePickupNetworkFakes({ stores: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(StoreRepositoryFake).refuse(500)`.
 */
export function providePickupNetworkFakes(
  seed: PickupNetworkSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'fulfilment.pickup-network.view',
        'fulfilment.pickup-network.manage',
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
    provideStoreRepositoryFake(),
    provideAddressRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(StoreRepositoryFake).setStores(seed.stores ?? storeMother.list(5));
      inject(AddressRepositoryFake).setAddresses(
        seed.addresses ?? addressMother.list(5),
      );
    }),
  ]);
}
