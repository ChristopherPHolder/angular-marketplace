import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RentalTitlePipe } from '../rental-title-pipe';

/** Up to four rentals next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-rental-comparison',
  imports: [DatePipe, MarketLink, MoneyPipe, RentalTitlePipe, TextPipe],
  templateUrl: './rental-comparison.html',
  styleUrl: './rental-comparison.scss',
})
export class RentalComparison {
  readonly rentals = input.required<readonly Rental[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.rentals()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.rentals().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    deposit: [...this.compared()].sort(
      (a, b) => (b.deposit?.amount ?? 0) - (a.deposit?.amount ?? 0),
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

  protected differs(field: keyof Rental): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
