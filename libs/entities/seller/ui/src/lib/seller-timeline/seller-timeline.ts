import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerTitlePipe } from '../seller-title-pipe';

/** Sellers in the order of here since, month by month. */
@Component({
  selector: 'entity-seller-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-timeline.html',
  styleUrl: './seller-timeline.scss',
})
export class SellerTimeline {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.sellers()
      .filter((one) => one.joinedAt)
      .sort((a, b) => (a.joinedAt ?? '').localeCompare(b.joinedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Seller[]>();
    for (const one of dated) {
      const month = (one.joinedAt ?? '').slice(0, 7);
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
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;
}
