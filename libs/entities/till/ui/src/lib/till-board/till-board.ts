import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { TILL_STATUSES, Till } from '@marketplace/entities/till/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TillTitlePipe } from '../till-title-pipe';

/** Tills in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-till-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    TillTitlePipe,
  ],
  templateUrl: './till-board.html',
  styleUrl: './till-board.scss',
})
export class TillBoard {
  readonly tills = input.required<readonly Till[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    TILL_STATUSES.map((status) => {
      const all = this.tills().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.float?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.tills().find((one) => one.float)?.float?.currency ?? 'EUR',
  );
}
