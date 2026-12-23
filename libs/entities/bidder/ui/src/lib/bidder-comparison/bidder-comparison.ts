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

/** Up to four bidders next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-bidder-comparison',
  imports: [
    BidderTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bidder-comparison.html',
  styleUrl: './bidder-comparison.scss',
})
export class BidderComparison {
  readonly bidders = input.required<readonly Bidder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.bidders()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.bidders().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    limit: [...this.compared()].sort(
      (a, b) => (b.limit?.amount ?? 0) - (a.limit?.amount ?? 0),
    )[0]?.id,
    bids: [...this.compared()].sort((a, b) => (b.bids ?? 0) - (a.bids ?? 0))[0]
      ?.id,
    won: [...this.compared()].sort((a, b) => (b.won ?? 0) - (a.won ?? 0))[0]
      ?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Bidder): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BIDDER_WAY_OPTIONS = BIDDER_WAY_OPTIONS;
}
