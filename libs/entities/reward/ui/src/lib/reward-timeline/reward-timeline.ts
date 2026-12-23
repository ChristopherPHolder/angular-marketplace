import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  Reward,
} from '@marketplace/entities/reward/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RewardTitlePipe } from '../reward-title-pipe';

/** Rewards in the order of ends, month by month. */
@Component({
  selector: 'entity-reward-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-timeline.html',
  styleUrl: './reward-timeline.scss',
})
export class RewardTimeline {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.rewards()
      .filter((one) => one.endsAt)
      .sort((a, b) => (a.endsAt ?? '').localeCompare(b.endsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Reward[]>();
    for (const one of dated) {
      const month = (one.endsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;
}
