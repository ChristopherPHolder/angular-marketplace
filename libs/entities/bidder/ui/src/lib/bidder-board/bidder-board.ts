import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BIDDER_STATUSES,
  BIDDER_WAY_OPTIONS,
  Bidder,
} from '@marketplace/entities/bidder/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidderTitlePipe } from '../bidder-title-pipe';

/** Bidders in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-bidder-board',
  imports: [
    BidderTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bidder-board.html',
  styleUrl: './bidder-board.scss',
})
export class BidderBoard {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    BIDDER_STATUSES.map((status) => {
      const all = this.bidders().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.limit?.amount ?? 0), 0),
      };
    }),
  );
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
}
