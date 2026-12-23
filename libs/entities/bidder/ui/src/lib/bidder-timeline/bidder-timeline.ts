import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { BIDDER_WAY_OPTIONS, Bidder } from '@marketplace/entities/bidder/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidderTitlePipe } from '../bidder-title-pipe';

/** Bidders in the order of registered, month by month. */
@Component({
  selector: 'entity-bidder-timeline',
  imports: [
    BidderTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bidder-timeline.html',
  styleUrl: './bidder-timeline.scss',
})
export class BidderTimeline {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.bidders()
      .filter((one) => one.registeredAt)
      .sort((a, b) =>
        (a.registeredAt ?? '').localeCompare(b.registeredAt ?? ''),
      );
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Bidder[]>();
    for (const one of dated) {
      const month = (one.registeredAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BIDDER_WAY_OPTIONS = BIDDER_WAY_OPTIONS;
}
