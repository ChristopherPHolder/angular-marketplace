import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** A push for one listing. */
@Service()
export class BoostsStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'advertising/boosts';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly moves = ['paused', 'running'] as const;
  protected override readonly leavesTracesIn = [inject(CampaignsStore)];
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}
