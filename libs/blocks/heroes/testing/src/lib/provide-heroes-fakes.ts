import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Guide } from '@marketplace/entities/guide/model';
import {
  GuideRepositoryFake,
  guideMother,
  provideGuideRepositoryFake,
} from '@marketplace/entities/guide/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface HeroesSeed {
  readonly listings?: readonly Listing[];
  readonly guides?: readonly Guide[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideHeroesFakes({ listings: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(ListingRepositoryFake).refuse(500)`.
 */
export function provideHeroesFakes(
  seed: HeroesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideListingRepositoryFake(),
    provideGuideRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
      inject(GuideRepositoryFake).setGuides(seed.guides ?? guideMother.list(5));
    }),
  ]);
}
