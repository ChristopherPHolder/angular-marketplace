import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  REWARD_STATUSES,
  Reward,
  rewardOption,
} from '@marketplace/entities/reward/model';

/** Where it stands, in a word and a color: draft, on offer, paused, gone. */
@Component({
  selector: 'entity-reward-label',
  imports: [Badge, TextPipe],
  templateUrl: './reward-label.html',
  styleUrl: './reward-label.scss',
})
export class RewardLabel {
  readonly reward = input.required<Reward>();

  protected readonly status = computed(() =>
    rewardOption(REWARD_STATUSES, this.reward().status),
  );
}
