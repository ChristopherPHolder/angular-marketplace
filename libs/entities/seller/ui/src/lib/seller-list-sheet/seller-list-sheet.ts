import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';

import { SellerTitlePipe } from '../seller-title-pipe';

/** All sellers as one table for paper, with sums below. */
@Component({
  selector: 'entity-seller-list-sheet',
  imports: [DatePipe, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-list-sheet.html',
  styleUrl: './seller-list-sheet.scss',
})
export class SellerListSheet {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.sellers();
    return {
      reviews: all.reduce((total, one) => total + (one.reviews ?? 0), 0),
      sales: all.reduce((total, one) => total + (one.sales ?? 0), 0),
      answersWithin: all.reduce(
        (total, one) => total + (one.answersWithin ?? 0),
        0,
      ),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
