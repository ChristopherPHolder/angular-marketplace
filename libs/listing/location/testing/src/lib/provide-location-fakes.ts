import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Address } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
  provideAddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LocationSeed {
  readonly addresses?: readonly Address[];
  readonly listings?: readonly Listing[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLocationFakes({ addresses: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(AddressRepositoryFake).refuse(500)`.
 */
export function provideLocationFakes(
  seed: LocationSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideAddressRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(AddressRepositoryFake).set(
        seed.addresses ?? addressMother.list(5),
      );
      inject(ListingRepositoryFake).set(seed.listings ?? listingMother.list(5));
    }),
  ]);
}
