import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CampaignLoader } from '@marketplace/entities/campaign/data-access';
import { Campaign } from '@marketplace/entities/campaign/model';
import { RewardLoader } from '@marketplace/entities/reward/data-access';
import { Reward } from '@marketplace/entities/reward/model';

/** Finds what the challenges of a page show. */
@Service()
export class ChallengesStore {
  private readonly campaignsLoader = inject(CampaignLoader);
  private readonly rewardsLoader = inject(RewardLoader);

  campaigns(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Campaign> | undefined> {
    return this.campaignsLoader.list(request);
  }

  campaign(id: () => string | undefined): ResourceRef<Campaign | undefined> {
    return this.campaignsLoader.one(id);
  }

  rewards(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Reward> | undefined> {
    return this.rewardsLoader.list(request);
  }

  reward(id: () => string | undefined): ResourceRef<Reward | undefined> {
    return this.rewardsLoader.one(id);
  }
}
