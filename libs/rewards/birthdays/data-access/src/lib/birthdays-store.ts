import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Something small for a day that matters. */
@Service()
export class BirthdaysStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'rewards/birthdays';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly moves = ['running', 'paused', 'ended'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
