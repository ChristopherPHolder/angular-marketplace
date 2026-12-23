import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PRICE_LIST_STATUSES,
  PriceList,
} from '@marketplace/entities/price-list/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PriceListTitlePipe } from '../price-list-title-pipe';

/** Price lists in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-price-list-board',
  imports: [DatePipe, MarketLink, NumberPipe, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-board.html',
  styleUrl: './price-list-board.scss',
})
export class PriceListBoard {
  readonly priceLists = input.required<readonly PriceList[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PRICE_LIST_STATUSES.map((status) => {
      const all = this.priceLists().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.discount ?? 0), 0),
      };
    }),
  );
}
