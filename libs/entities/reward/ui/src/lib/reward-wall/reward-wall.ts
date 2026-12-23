import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Reward } from '@marketplace/entities/reward/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RewardTitlePipe } from '../reward-title-pipe';

/** The rewards by their picture, large enough to recognise. */
@Component({
  selector: 'entity-reward-wall',
  imports: [MarketLink, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-wall.html',
  styleUrl: './reward-wall.scss',
})
export class RewardWall {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.rewards().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.rewards().length - this.pictured().length,
  );
}
