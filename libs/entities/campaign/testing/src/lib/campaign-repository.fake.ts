import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { CampaignRepository } from '@marketplace/entities/campaign/data-access';
import {
  Campaign,
  CampaignDraft,
  CAMPAIGN_KIND,
} from '@marketplace/entities/campaign/model';
import { campaignMother } from './campaign.mother';

/** Keeps campaigns in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class CampaignRepositoryFake extends KindRepositoryFake<
  Campaign,
  CampaignDraft
> {
  readonly kind = CAMPAIGN_KIND;
  protected readonly mother = campaignMother;
}

export function provideCampaignRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    CampaignRepositoryFake,
    { provide: CampaignRepository, useExisting: CampaignRepositoryFake },
  ]);
}
