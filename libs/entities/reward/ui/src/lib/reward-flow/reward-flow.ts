import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  REWARD_STATUSES,
  Reward,
  nextRewardStatuses,
} from '@marketplace/entities/reward/model';

/** Every status one reward can have, where it is now and what may come next. */
@Component({
  selector: 'entity-reward-flow',
  imports: [TextPipe],
  templateUrl: './reward-flow.html',
  styleUrl: './reward-flow.scss',
})
export class RewardFlow {
  readonly reward = input.required<Reward>();

  protected readonly looking = linkedSignal(() => this.reward().status);
  protected readonly steps = computed(() => {
    const next = nextRewardStatuses(this.reward());
    return REWARD_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.reward().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRewardStatuses({
      ...this.reward(),
      status: this.looking(),
    });
    return REWARD_STATUSES.filter(({ value }) => next.includes(value));
  });
}
