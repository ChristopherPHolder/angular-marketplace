import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BIDDER_WAY_OPTIONS, Bidder } from '@marketplace/entities/bidder/model';

import { BidderTitlePipe } from '../bidder-title-pipe';

/** All bidders as one table for paper, with sums below. */
@Component({
  selector: 'entity-bidder-list-sheet',
  imports: [BidderTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bidder-list-sheet.html',
  styleUrl: './bidder-list-sheet.scss',
})
export class BidderListSheet {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.bidders();
    return {
      limit: all.reduce((total, one) => total + (one.limit?.amount ?? 0), 0),
      bids: all.reduce((total, one) => total + (one.bids ?? 0), 0),
      won: all.reduce((total, one) => total + (one.won ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.bidders().find((one) => one.limit)?.limit?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BIDDER_WAY_OPTIONS = BIDDER_WAY_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
