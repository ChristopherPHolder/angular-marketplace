import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { PartnerLoader } from '@marketplace/entities/partner/data-access';
import { Partner } from '@marketplace/entities/partner/model';
import { RewardLoader } from '@marketplace/entities/reward/data-access';
import { Reward } from '@marketplace/entities/reward/model';

/** Finds what the partner rewards of a page show. */
@Service()
export class PartnerRewardsStore {
  private readonly partnersLoader = inject(PartnerLoader);
  private readonly rewardsLoader = inject(RewardLoader);

  partners(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Partner> | undefined> {
    return this.partnersLoader.list(request);
  }

  partner(id: () => string | undefined): ResourceRef<Partner | undefined> {
    return this.partnersLoader.one(id);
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
