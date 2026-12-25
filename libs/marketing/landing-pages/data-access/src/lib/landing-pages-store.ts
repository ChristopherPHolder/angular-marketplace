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
import { ArticleLoader } from '@marketplace/entities/article/data-access';

/** Pages that a campaign leads to. */
@Service()
export class LandingPagesStore extends KindStore<
  MarketingCampaign,
  MarketingCampaignDraft
> {
  protected readonly domain = 'marketing/landing-pages';
  protected readonly loader = inject(MarketingCampaignLoader);
  protected readonly repository = inject(MarketingCampaignRepository);
  protected override readonly moves = ['running', 'paused', 'done'] as const;
  protected override readonly leavesTracesIn = [inject(CampaignsStore)];
  readonly articles = moreOf(ArticleLoader);
  readonly article = oneOf(ArticleLoader);
}
