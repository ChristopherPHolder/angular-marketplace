import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  REWARD_STATUSES,
  Reward,
} from '@marketplace/entities/reward/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RewardTitlePipe } from '../reward-title-pipe';

/** Rewards in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-reward-board',
  imports: [DatePipe, MarketLink, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-board.html',
  styleUrl: './reward-board.scss',
})
export class RewardBoard {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    REWARD_STATUSES.map((status) => {
      const all = this.rewards().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.points ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;
}
