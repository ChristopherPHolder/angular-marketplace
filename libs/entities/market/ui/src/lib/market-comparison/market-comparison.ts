import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketTitlePipe } from '../market-title-pipe';

/** Up to four markets next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-market-comparison',
  imports: [DatePipe, MarketLink, MarketTitlePipe, NumberPipe, TextPipe],
  templateUrl: './market-comparison.html',
  styleUrl: './market-comparison.scss',
})
export class MarketComparison {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.markets()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.markets().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    listings: [...this.compared()].sort(
      (a, b) => (b.listings ?? 0) - (a.listings ?? 0),
    )[0]?.id,
    version: [...this.compared()].sort(
      (a, b) => (b.version ?? 0) - (a.version ?? 0),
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

  protected differs(field: keyof Market): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
