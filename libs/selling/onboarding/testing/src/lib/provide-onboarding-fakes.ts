import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { SessionLoader } from '@marketplace/core/session/data-access';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
} from '@marketplace/entities/seller/testing';

export interface OnboardingSeed {
  /** Nobody has a shop, unless a test says otherwise. */
  readonly sellers?: readonly Seller[];
  readonly listings?: readonly Listing[];
  /** What whoever is signed in may do. */
  readonly permissions?: readonly string[];
}

/** Somebody signed in as `demo:1`, who has no shop yet. */
export function provideOnboardingFakes({
  sellers = [],
  listings = [],
  permissions = [],
}: OnboardingSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideApiClientFake(),
    SessionLoader,
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideSellerRepositoryFake(),
    provideListingRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SellerRepositoryFake).set(sellers);
      inject(ListingRepositoryFake).set(listings);
    }),
  ]);
}
