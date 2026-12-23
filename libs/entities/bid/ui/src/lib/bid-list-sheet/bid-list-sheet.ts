import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';

import { BidTitlePipe } from '../bid-title-pipe';

/** All bids as one table for paper, with sums below. */
@Component({
  selector: 'entity-bid-list-sheet',
  imports: [BidTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bid-list-sheet.html',
  styleUrl: './bid-list-sheet.scss',
})
export class BidListSheet {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.bids();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      maximum: all.reduce(
        (total, one) => total + (one.maximum?.amount ?? 0),
        0,
      ),
      position: all.reduce((total, one) => total + (one.position ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.bids().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
