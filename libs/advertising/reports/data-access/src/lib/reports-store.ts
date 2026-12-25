import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';

/** Whether ads were worth it. */
@Service()
export class ReportsStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'advertising/reports';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly leavesTracesIn = [inject(CampaignsStore)];
}
