import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Members bringing their friends. */
@Service()
export class ReferralProgramStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'rewards/referral-program';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly moves = ['paused', 'running'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}
