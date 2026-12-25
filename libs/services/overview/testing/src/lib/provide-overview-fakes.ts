import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Booking } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Quote } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
} from '@marketplace/entities/quote/testing';

/** Who is signed in. What a test shows them has to be theirs. */
export const CUSTOMER = 'demo:ada';

export interface OverviewSeed {
  readonly offers?: readonly Quote[];
  readonly appointments?: readonly Booking[];
  readonly listings?: readonly Listing[];
  /** The services this market has, such as `services/finance`. */
  readonly modules?: readonly string[];
}

/** Somebody signed in, with these offers and days. Nothing, unless a test says so. */
export function provideOverviewFakes({
  offers = [],
  appointments = [],
  listings = [],
  modules = [],
}: OverviewSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', modules: [...modules] }),
    provideSignedInUser(userMother.buyer({ id: CUSTOMER })),
    provideApiClientFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideBookingRepositoryFake(),
    provideListingRepositoryFake(),
    provideQuoteRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(QuoteRepositoryFake).set(offers);
      inject(BookingRepositoryFake).set(appointments);
      inject(ListingRepositoryFake).set(listings);
    }),
  ]);
}
