import { Component, computed, input, output } from '@angular/core';
import { LoyaltyReward } from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon, IconName } from '@marketplace/design-system/icon';

const ICONS: Readonly<Record<LoyaltyReward['kind'], IconName>> = {
  'free-delivery': 'truck',
  amount: 'tag',
  percentage: 'star',
  gift: 'gift',
};

/**
 * Something points can buy. It asks once more before it takes any, in the same
 * place, and says how many are missing while there are too few.
 */
@Component({
  selector: 'account-reward-card',
  imports: [Button, Icon, NumberPipe, TextPipe],
  templateUrl: './reward-card.html',
  styleUrl: './reward-card.scss',
})
export class RewardCard {
  readonly reward = input.required<LoyaltyReward>();
  readonly balance = input.required<number>();
  readonly isBusy = input(false);
  /** Somebody opened the question whether they really want it. */
  readonly isAsking = input(false);
  readonly asked = output<boolean>();
  readonly taken = output<void>();

  protected readonly icon = computed(() => ICONS[this.reward().kind]);
  protected readonly missing = computed(() =>
    Math.max(this.reward().points - this.balance(), 0),
  );
}
