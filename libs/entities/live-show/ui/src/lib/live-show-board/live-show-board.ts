import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LIVE_SHOW_STATUSES,
  LiveShow,
} from '@marketplace/entities/live-show/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LiveShowTitlePipe } from '../live-show-title-pipe';

/** Live shows in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-live-show-board',
  imports: [DatePipe, LiveShowTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './live-show-board.html',
  styleUrl: './live-show-board.scss',
})
export class LiveShowBoard {
  readonly liveShows = input.required<readonly LiveShow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    LIVE_SHOW_STATUSES.map((status) => {
      const all = this.liveShows().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.minutes ?? 0), 0),
      };
    }),
  );
}
