import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  REWARD_STATUSES,
  Reward,
} from '@marketplace/entities/reward/model';

/** How many rewards there are of each kind and what they add up to. */
@Component({
  selector: 'entity-reward-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './reward-breakdown.html',
  styleUrl: './reward-breakdown.scss',
})
export class RewardBreakdown {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? REWARD_STATUSES : REWARD_KIND_OPTIONS;
    const all = this.rewards();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.points ?? 0), 0),
      };
    });
  });
}
