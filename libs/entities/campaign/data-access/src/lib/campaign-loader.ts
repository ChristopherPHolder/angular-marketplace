import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Campaign } from '@marketplace/entities/campaign/model';
import { CampaignRepository } from './campaign-repository';

/** Loads campaigns for a page, and follows what is asked for. */
@Service()
export class CampaignLoader extends KindLoader<Campaign> {
  protected readonly repository = inject(CampaignRepository);
}
