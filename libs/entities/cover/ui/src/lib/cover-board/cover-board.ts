import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { COVER_STATUSES, Cover } from '@marketplace/entities/cover/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CoverTitlePipe } from '../cover-title-pipe';

/** Covers in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-cover-board',
  imports: [
    CoverTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './cover-board.html',
  styleUrl: './cover-board.scss',
})
export class CoverBoard {
  readonly covers = input.required<readonly Cover[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    COVER_STATUSES.map((status) => {
      const all = this.covers().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.premium?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.covers().find((one) => one.premium)?.premium?.currency ?? 'EUR',
  );
}
