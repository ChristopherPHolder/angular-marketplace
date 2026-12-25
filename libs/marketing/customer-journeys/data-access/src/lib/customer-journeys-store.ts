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
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';
import { SegmentLoader } from '@marketplace/entities/segment/data-access';

/** Messages that follow what somebody does. */
@Service()
export class CustomerJourneysStore extends KindStore<
  MarketingCampaign,
  MarketingCampaignDraft
> {
  protected readonly domain = 'marketing/customer-journeys';
  protected readonly loader = inject(MarketingCampaignLoader);
  protected readonly repository = inject(MarketingCampaignRepository);
  protected override readonly moves = ['running', 'paused'] as const;
  protected override readonly leavesTracesIn = [inject(CampaignsStore)];
  readonly segments = moreOf(SegmentLoader);
  readonly segment = oneOf(SegmentLoader);
}
