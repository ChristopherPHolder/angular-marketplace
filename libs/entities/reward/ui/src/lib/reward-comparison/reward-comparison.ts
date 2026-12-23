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

/** Up to four rewards next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-reward-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, RewardTitlePipe, TextPipe],
  templateUrl: './reward-comparison.html',
  styleUrl: './reward-comparison.scss',
})
export class RewardComparison {
  readonly rewards = input.required<readonly Reward[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.rewards()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.rewards().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    points: [...this.compared()].sort(
      (a, b) => (b.points ?? 0) - (a.points ?? 0),
    )[0]?.id,
    stock: [...this.compared()].sort(
      (a, b) => (b.stock ?? 0) - (a.stock ?? 0),
    )[0]?.id,
    redeemed: [...this.compared()].sort(
      (a, b) => (b.redeemed ?? 0) - (a.redeemed ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Reward): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;
}
