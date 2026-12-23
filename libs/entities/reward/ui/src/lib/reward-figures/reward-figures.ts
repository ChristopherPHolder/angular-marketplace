import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Reward } from '@marketplace/entities/reward/model';

/** The numbers of all rewards together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-reward-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './reward-figures.html',
  styleUrl: './reward-figures.scss',
})
export class RewardFigures {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly points = computed(() =>
    this.figure(
      this.rewards().map((one) => one.points),
      undefined,
    ),
  );
  protected readonly stock = computed(() =>
    this.figure(
      this.rewards().map((one) => one.stock),
      undefined,
    ),
  );
  protected readonly redeemed = computed(() =>
    this.figure(
      this.rewards().map((one) => one.redeemed),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
