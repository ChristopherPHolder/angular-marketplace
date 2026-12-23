import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  Reward,
} from '@marketplace/entities/reward/model';

import { RewardTitlePipe } from '../reward-title-pipe';

/** All rewards as one table for paper, with sums below. */
@Component({
  selector: 'entity-reward-list-sheet',
  imports: [DatePipe, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-list-sheet.html',
  styleUrl: './reward-list-sheet.scss',
})
export class RewardListSheet {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.rewards();
    return {
      points: all.reduce((total, one) => total + (one.points ?? 0), 0),
      stock: all.reduce((total, one) => total + (one.stock ?? 0), 0),
      redeemed: all.reduce((total, one) => total + (one.redeemed ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
