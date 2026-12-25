import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Campaign,
  CampaignDraft,
  CAMPAIGN_KIND,
} from '@marketplace/entities/campaign/model';

/** The campaigns of the current market, from our own backend. */
@Service()
export class CampaignRepository extends KindRepository<
  Campaign,
  CampaignDraft
> {
  readonly kind = CAMPAIGN_KIND;
}
