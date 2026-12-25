import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  MarketingCampaign,
  MarketingCampaignDraft,
  MARKETING_CAMPAIGN_KIND,
} from '@marketplace/entities/marketing-campaign/model';

/** The marketing campaigns of the current market, from our own backend. */
@Service()
export class MarketingCampaignRepository extends KindRepository<
  MarketingCampaign,
  MarketingCampaignDraft
> {
  readonly kind = MARKETING_CAMPAIGN_KIND;
}
