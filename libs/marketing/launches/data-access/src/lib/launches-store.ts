import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
} from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Bringing something new into the market. */
@Service()
export class LaunchesStore extends KindStore<
  MarketingCampaign,
  MarketingCampaignDraft
> {
  protected readonly domain = 'marketing/launches';
  protected readonly loader = inject(MarketingCampaignLoader);
  protected readonly repository = inject(MarketingCampaignRepository);
  protected override readonly moves = ['scheduled', 'running', 'done'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
