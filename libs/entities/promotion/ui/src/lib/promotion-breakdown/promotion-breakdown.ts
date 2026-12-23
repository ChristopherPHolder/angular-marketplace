import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
  Promotion,
} from '@marketplace/entities/promotion/model';

/** How many promotions there are of each kind and what they add up to. */
@Component({
  selector: 'entity-promotion-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './promotion-breakdown.html',
  styleUrl: './promotion-breakdown.scss',
})
export class PromotionBreakdown {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? PROMOTION_STATUSES : PROMOTION_KIND_OPTIONS;
    const all = this.promotions();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.promotions().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
