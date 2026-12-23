import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  SELLER_STATUSES,
  Seller,
} from '@marketplace/entities/seller/model';

/** How many sellers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-seller-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './seller-breakdown.html',
  styleUrl: './seller-breakdown.scss',
})
export class SellerBreakdown {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? SELLER_STATUSES : SELLER_KIND_OPTIONS;
    const all = this.sellers();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.reviews ?? 0), 0),
      };
    });
  });
}
