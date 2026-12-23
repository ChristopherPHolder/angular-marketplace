import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { LOT_STATUSES, Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotTitlePipe } from '../lot-title-pipe';

/** Lots in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-lot-board',
  imports: [
    DatePipe,
    LotTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './lot-board.html',
  styleUrl: './lot-board.scss',
})
export class LotBoard {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    LOT_STATUSES.map((status) => {
      const all = this.lots().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.estimate?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.lots().find((one) => one.estimate)?.estimate?.currency ?? 'EUR',
  );
}
