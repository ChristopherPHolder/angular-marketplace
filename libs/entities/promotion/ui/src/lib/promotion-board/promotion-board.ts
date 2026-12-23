import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
  Promotion,
} from '@marketplace/entities/promotion/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PromotionTitlePipe } from '../promotion-title-pipe';

/** Promotions in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-promotion-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-board.html',
  styleUrl: './promotion-board.scss',
})
export class PromotionBoard {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PROMOTION_STATUSES.map((status) => {
      const all = this.promotions().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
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
}
