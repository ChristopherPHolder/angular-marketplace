import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { BudgetsStore } from '@marketplace/advertising/budgets/data-access';
import { CreativesStore } from '@marketplace/advertising/creatives/data-access';

/** Being seen for money. */
@Service()
export class CampaignsStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'advertising/campaigns';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly moves = ['running', 'paused', 'ended'] as const;
  protected override readonly leavesTracesIn = [
    inject(BudgetsStore),
    inject(CreativesStore),
  ];
}
