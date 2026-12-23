import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Collection } from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  collectionMother,
  provideCollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ShopfrontsSeed {
  readonly sellers?: readonly Seller[];
  readonly listings?: readonly Listing[];
  readonly collections?: readonly Collection[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideShopfrontsFakes({ sellers: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(SellerRepositoryFake).refuse(500)`.
 */
export function provideShopfrontsFakes(
  seed: ShopfrontsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSellerRepositoryFake(),
    provideListingRepositoryFake(),
    provideCollectionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(SellerRepositoryFake).setSellers(
        seed.sellers ?? sellerMother.list(5),
      );
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
      inject(CollectionRepositoryFake).setCollections(
        seed.collections ?? collectionMother.list(5),
      );
    }),
  ]);
}
