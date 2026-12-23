import { Pipe, PipeTransform } from '@angular/core';
import { Reward, rewardTitle } from '@marketplace/entities/reward/model';

/** What it is called: `{{ reward | rewardTitle }}`. Nothing while there is none. */
@Pipe({ name: 'rewardTitle' })
export class RewardTitlePipe implements PipeTransform {
  transform(reward: Reward | null | undefined): string {
    return reward ? rewardTitle(reward) : '';
  }
}
