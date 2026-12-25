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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Draws and competitions. */
@Service()
export class ContestsStore extends KindStore<
  MarketingCampaign,
  MarketingCampaignDraft
> {
  protected readonly domain = 'marketing/contests';
  protected readonly loader = inject(MarketingCampaignLoader);
  protected readonly repository = inject(MarketingCampaignRepository);
  protected override readonly moves = ['running', 'done'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
