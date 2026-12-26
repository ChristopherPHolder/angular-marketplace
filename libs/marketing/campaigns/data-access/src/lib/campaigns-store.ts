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
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Messages with a goal, a budget and an end. */
@Service()
export class CampaignsStore extends KindStore<
  MarketingCampaign,
  MarketingCampaignDraft
> {
  protected readonly domain = 'marketing/campaigns';
  protected readonly loader = inject(MarketingCampaignLoader);
  protected readonly repository = inject(MarketingCampaignRepository);
  protected override readonly moves = ['running', 'paused', 'done'] as const;
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
