import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { MARKET_STATUSES, Market } from '@marketplace/entities/market/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketTitlePipe } from '../market-title-pipe';

/** Markets in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-market-board',
  imports: [DatePipe, MarketLink, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-board.html',
  styleUrl: './market-board.scss',
})
export class MarketBoard {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    MARKET_STATUSES.map((status) => {
      const all = this.markets().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.listings ?? 0), 0),
      };
    }),
  );
}
