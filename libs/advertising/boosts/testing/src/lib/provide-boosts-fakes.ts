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
import { Campaign } from '@marketplace/entities/campaign/model';
import {
  CampaignRepositoryFake,
  campaignMother,
  provideCampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BoostsSeed {
  readonly campaigns?: readonly Campaign[];
  readonly listings?: readonly Listing[];
  readonly sellers?: readonly Seller[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBoostsFakes({ campaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CampaignRepositoryFake).refuse(500)`.
 */
export function provideBoostsFakes(
  seed: BoostsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['advertising.boosts.view', 'advertising.boosts.manage'],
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
    provideCampaignRepositoryFake(),
    provideListingRepositoryFake(),
    provideSellerRepositoryFake(),
    provideMediaAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CampaignRepositoryFake).setCampaigns(
        seed.campaigns ?? campaignMother.list(5),
      );
      inject(ListingRepositoryFake).setListings(
        seed.listings ?? listingMother.list(5),
      );
      inject(SellerRepositoryFake).setSellers(
        seed.sellers ?? sellerMother.list(5),
      );
    }),
  ]);
}
