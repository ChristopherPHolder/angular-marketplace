import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Bid } from '@marketplace/entities/bid/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidTitlePipe } from '../bid-title-pipe';

/** Up to four bids next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-bid-comparison',
  imports: [
    BidTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bid-comparison.html',
  styleUrl: './bid-comparison.scss',
})
export class BidComparison {
  readonly bids = input.required<readonly Bid[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.bids()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.bids().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    maximum: [...this.compared()].sort(
      (a, b) => (b.maximum?.amount ?? 0) - (a.maximum?.amount ?? 0),
    )[0]?.id,
    position: [...this.compared()].sort(
      (a, b) => (b.position ?? 0) - (a.position ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Bid): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
