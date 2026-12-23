import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Handover } from '@marketplace/services/rentals/util';

export const HANDOVER_API =
  'markets/wheels/areas/services/rentals/demo:3/handover';

/** Three nights for 300, with a deposit of 200. From March 10 to 13. */
export const RENTAL = bookingMother.build({
  id: 'demo:3',
  kind: 'stay',
  status: 'confirmed',
  listingId: 'demo:7',
  listingName: 'Camper van',
  place: 'Tarnwick',
  startsAt: '2026-03-10T14:00:00.000Z',
  endsAt: '2026-03-13T10:00:00.000Z',
  total: { amount: 300, currency: 'EUR' },
  deposit: { amount: 200, currency: 'EUR' },
});

export interface RentalSeed {
  readonly handover?: Handover;
  readonly listings?: readonly Listing[];
}

/** Somebody who borrows a van for three nights. Nothing is signed, unless a test says so. */
export function provideRentalFakes({
  handover = {},
  listings = [],
}: RentalSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({
      market: 'wheels',
      name: 'Wheels',
      language: 'en',
      currency: 'EUR',
    }),
    provideSignedInUser(userMother.buyer()),
    provideApiClientFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: { find: () => undefined, load: async () => undefined },
    },
    provideBookingRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ApiClientFake).onGet(HANDOVER_API, handover);
      inject(BookingRepositoryFake).setBookings([RENTAL]);
      inject(ListingRepositoryFake).setListings(listings);
    }),
  ]);
}
