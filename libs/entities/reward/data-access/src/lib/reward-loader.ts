import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Reward } from '@marketplace/entities/reward/model';
import { RewardRepository } from './reward-repository';

/** Loads rewards for a page, and follows what is asked for. */
@Service()
export class RewardLoader extends KindLoader<Reward> {
  protected readonly repository = inject(RewardRepository);
}
