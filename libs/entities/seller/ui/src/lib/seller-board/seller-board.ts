import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  SELLER_STATUSES,
  Seller,
} from '@marketplace/entities/seller/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerTitlePipe } from '../seller-title-pipe';

/** Sellers in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-seller-board',
  imports: [DatePipe, MarketLink, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-board.html',
  styleUrl: './seller-board.scss',
})
export class SellerBoard {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SELLER_STATUSES.map((status) => {
      const all = this.sellers().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.reviews ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;
}
