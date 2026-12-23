import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SEASON_STATUSES, Season } from '@marketplace/entities/season/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SeasonTitlePipe } from '../season-title-pipe';

/** Season tickets in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-season-board',
  imports: [DatePipe, MarketLink, NumberPipe, SeasonTitlePipe, TextPipe],
  templateUrl: './season-board.html',
  styleUrl: './season-board.scss',
})
export class SeasonBoard {
  readonly seasons = input.required<readonly Season[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SEASON_STATUSES.map((status) => {
      const all = this.seasons().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.atMost ?? 0), 0),
      };
    }),
  );
}
