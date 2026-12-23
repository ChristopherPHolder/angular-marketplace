import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Lot } from '@marketplace/entities/lot/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LotTitlePipe } from '../lot-title-pipe';

/** Up to four lots next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-lot-comparison',
  imports: [
    DatePipe,
    LotTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './lot-comparison.html',
  styleUrl: './lot-comparison.scss',
})
export class LotComparison {
  readonly lots = input.required<readonly Lot[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.lots()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.lots().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    estimate: [...this.compared()].sort(
      (a, b) => (b.estimate?.amount ?? 0) - (a.estimate?.amount ?? 0),
    )[0]?.id,
    number: [...this.compared()].sort(
      (a, b) => (b.number ?? 0) - (a.number ?? 0),
    )[0]?.id,
    startingPrice: [...this.compared()].sort(
      (a, b) => (b.startingPrice?.amount ?? 0) - (a.startingPrice?.amount ?? 0),
    )[0]?.id,
    reserve: [...this.compared()].sort(
      (a, b) => (b.reserve?.amount ?? 0) - (a.reserve?.amount ?? 0),
    )[0]?.id,
    highest: [...this.compared()].sort(
      (a, b) => (b.highest?.amount ?? 0) - (a.highest?.amount ?? 0),
    )[0]?.id,
    bids: [...this.compared()].sort((a, b) => (b.bids ?? 0) - (a.bids ?? 0))[0]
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

  protected differs(field: keyof Lot): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
