import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import { MarketingCampaignRepository } from './marketing-campaign-repository';

/** Loads marketing campaigns for a page, and follows what is asked for. */
@Service()
export class MarketingCampaignLoader extends KindLoader<MarketingCampaign> {
  protected readonly repository = inject(MarketingCampaignRepository);
}
