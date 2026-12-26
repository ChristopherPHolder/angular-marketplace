import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Reward,
  RewardDraft,
  REWARD_KIND,
} from '@marketplace/entities/reward/model';

/** The rewards of the current market, from our own backend. */
@Service()
export class RewardRepository extends KindRepository<Reward, RewardDraft> {
  readonly kind = REWARD_KIND;
}
