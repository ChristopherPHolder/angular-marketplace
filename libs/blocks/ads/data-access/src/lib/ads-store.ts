import { ResourceRef, Service, inject, resource } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  Campaign,
  CampaignPlacement,
} from '@marketplace/entities/campaign/model';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** One campaign that is running, and what of it is still for sale. */
export interface Ad {
  readonly campaign: Campaign;
  /** Never empty: an ad for something that is gone is no use to anybody. */
  readonly listings: readonly Listing[];
}

export interface AdRequest {
  readonly placement: CampaignPlacement;
  /** From 1. Two ads on a page have different ones. */
  readonly position: number;
  /** Only campaigns with something that has a video. */
  readonly isFilmed?: boolean;
}

/** More campaigns than this for one place are left out. */
const MOST = 12;

/** Finds the campaigns that are running. */
@Service()
export class AdsStore {
  private readonly campaigns = inject(CampaignRepository);
  private readonly listings = inject(ListingRepository);
  private readonly market = inject(MarketStore);

  /** `null` when nobody advertises there. Call it where `inject()` works. */
  ad(request: AdRequest): ResourceRef<Ad | null | undefined> {
    const { placement, position, isFilmed = false } = request;
    const { market } = this.market.configuration();
    return resource({
      // One request for both, so the page the server sent has everything in it.
      id: `ad:${market}:${placement}:${position}:${isFilmed}`,
      loader: async () => {
        const ads = await this.running(placement);
        const fitting = ads.filter(
          ({ listings }) =>
            !isFilmed || listings.some(({ videoAddress }) => videoAddress),
        );
        return fitting[position - 1] ?? null;
      },
    });
  }

  private async running(placement: CampaignPlacement): Promise<readonly Ad[]> {
    const { items } = await this.campaigns.list({
      filters: { status: 'running', placement },
      sort: '-startsAt',
      pageSize: MOST,
    });
    const ids = [...new Set(items.flatMap(({ listingIds }) => listingIds))];
    const listings = ids.length ? await this.listings.find(ids) : [];
    const live = listings.filter(({ status }) => status === 'live');
    return items
      .map((campaign) => ({
        campaign,
        listings: live.filter(({ id }) => campaign.listingIds.includes(id)),
      }))
      .filter((ad) => ad.listings.length);
  }
}
