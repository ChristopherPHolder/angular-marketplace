import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BID_STATUSES, Bid } from '@marketplace/entities/bid/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidTitlePipe } from '../bid-title-pipe';

/** Bids in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-bid-board',
  imports: [
    BidTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bid-board.html',
  styleUrl: './bid-board.scss',
})
export class BidBoard {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    BID_STATUSES.map((status) => {
      const all = this.bids().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () => this.bids().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
