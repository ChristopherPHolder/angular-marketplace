import { Component, computed, input } from '@angular/core';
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

import { PromotionTitlePipe } from '../promotion-title-pipe';

/** All promotions as one table for paper, with sums below. */
@Component({
  selector: 'entity-promotion-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, PromotionTitlePipe, TextPipe],
  templateUrl: './promotion-list-sheet.html',
  styleUrl: './promotion-list-sheet.scss',
})
export class PromotionListSheet {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.promotions();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      minimum: all.reduce(
        (total, one) => total + (one.minimum?.amount ?? 0),
        0,
      ),
      used: all.reduce((total, one) => total + (one.used ?? 0), 0),
      limit: all.reduce((total, one) => total + (one.limit ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.promotions().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PROMOTION_KIND_OPTIONS = PROMOTION_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
