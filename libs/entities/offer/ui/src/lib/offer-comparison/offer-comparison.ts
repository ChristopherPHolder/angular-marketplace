import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { OfferTitlePipe } from '../offer-title-pipe';

/** Up to four offers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-offer-comparison',
  imports: [DatePipe, MarketLink, MoneyPipe, OfferTitlePipe, TextPipe],
  templateUrl: './offer-comparison.html',
  styleUrl: './offer-comparison.scss',
})
export class OfferComparison {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.offers()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.offers().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    askingPrice: [...this.compared()].sort(
      (a, b) => (b.askingPrice?.amount ?? 0) - (a.askingPrice?.amount ?? 0),
    )[0]?.id,
    counterAmount: [...this.compared()].sort(
      (a, b) => (b.counterAmount?.amount ?? 0) - (a.counterAmount?.amount ?? 0),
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

  protected differs(field: keyof Offer): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
