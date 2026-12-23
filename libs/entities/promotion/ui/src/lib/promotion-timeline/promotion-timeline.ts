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

/** Promotions in the order of starts, month by month. */
@Component({
  selector: 'entity-promotion-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-timeline.html',
  styleUrl: './promotion-timeline.scss',
})
export class PromotionTimeline {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.promotions()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Promotion[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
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
  protected readonly PROMOTION_KIND_OPTIONS = PROMOTION_KIND_OPTIONS;
}
