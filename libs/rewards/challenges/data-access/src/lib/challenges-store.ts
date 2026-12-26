import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Campaign, CampaignDraft } from '@marketplace/entities/campaign/model';
import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import { RewardLoader } from '@marketplace/entities/reward/data-access';

/** Small goals with a prize. */
@Service()
export class ChallengesStore extends KindStore<Campaign, CampaignDraft> {
  protected readonly domain = 'rewards/challenges';
  protected readonly loader = inject(CampaignLoader);
  protected readonly repository = inject(CampaignRepository);
  protected override readonly moves = ['running', 'paused', 'ended'] as const;
  readonly rewards = moreOf(RewardLoader);
  readonly reward = oneOf(RewardLoader);
}
