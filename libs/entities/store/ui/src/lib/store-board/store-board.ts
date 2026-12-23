import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { STORE_STATUSES, Store } from '@marketplace/entities/store/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoreTitlePipe } from '../store-title-pipe';

/** Stores in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-store-board',
  imports: [DatePipe, MarketLink, NumberPipe, StoreTitlePipe, TextPipe],
  templateUrl: './store-board.html',
  styleUrl: './store-board.scss',
})
export class StoreBoard {
  readonly stores = input.required<readonly Store[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    STORE_STATUSES.map((status) => {
      const all = this.stores().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.area ?? 0), 0),
      };
    }),
  );
}
