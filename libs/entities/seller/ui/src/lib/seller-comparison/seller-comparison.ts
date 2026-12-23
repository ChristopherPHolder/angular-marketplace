import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerTitlePipe } from '../seller-title-pipe';

/** Up to four sellers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-seller-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, SellerTitlePipe, TextPipe],
  templateUrl: './seller-comparison.html',
  styleUrl: './seller-comparison.scss',
})
export class SellerComparison {
  readonly sellers = input.required<readonly Seller[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.sellers()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.sellers().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    reviews: [...this.compared()].sort(
      (a, b) => (b.reviews ?? 0) - (a.reviews ?? 0),
    )[0]?.id,
    rating: [...this.compared()].sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    )[0]?.id,
    sales: [...this.compared()].sort(
      (a, b) => (b.sales ?? 0) - (a.sales ?? 0),
    )[0]?.id,
    answersWithin: [...this.compared()].sort(
      (a, b) => (b.answersWithin ?? 0) - (a.answersWithin ?? 0),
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

  protected differs(field: keyof Seller): boolean {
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
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;
}
