import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PROMOTION_KIND_OPTIONS,
  Promotion,
} from '@marketplace/entities/promotion/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PromotionTitlePipe } from '../promotion-title-pipe';

/** Up to four promotions next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-promotion-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-comparison.html',
  styleUrl: './promotion-comparison.scss',
})
export class PromotionComparison {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.promotions()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.promotions().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    percentage: [...this.compared()].sort(
      (a, b) => (b.percentage ?? 0) - (a.percentage ?? 0),
    )[0]?.id,
    minimum: [...this.compared()].sort(
      (a, b) => (b.minimum?.amount ?? 0) - (a.minimum?.amount ?? 0),
    )[0]?.id,
    used: [...this.compared()].sort((a, b) => (b.used ?? 0) - (a.used ?? 0))[0]
      ?.id,
    limit: [...this.compared()].sort(
      (a, b) => (b.limit ?? 0) - (a.limit ?? 0),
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

  protected differs(field: keyof Promotion): boolean {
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
  protected readonly PROMOTION_KIND_OPTIONS = PROMOTION_KIND_OPTIONS;
}
