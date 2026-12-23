import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { PolicyLoader } from '@marketplace/entities/policy/data-access';
import { Policy } from '@marketplace/entities/policy/model';
import { RewardLoader } from '@marketplace/entities/reward/data-access';
import { Reward } from '@marketplace/entities/reward/model';

/** Finds what the program terms of a page show. */
@Service()
export class ProgramTermsStore {
  private readonly policiesLoader = inject(PolicyLoader);
  private readonly rewardsLoader = inject(RewardLoader);

  policies(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Policy> | undefined> {
    return this.policiesLoader.list(request);
  }

  policy(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.policiesLoader.one(id);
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
