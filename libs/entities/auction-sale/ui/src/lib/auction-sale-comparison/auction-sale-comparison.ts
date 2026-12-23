import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  AUCTION_SALE_KIND_OPTIONS,
  AuctionSale,
} from '@marketplace/entities/auction-sale/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AuctionSaleTitlePipe } from '../auction-sale-title-pipe';

/** Up to four auctions next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-auction-sale-comparison',
  imports: [
    AuctionSaleTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './auction-sale-comparison.html',
  styleUrl: './auction-sale-comparison.scss',
})
export class AuctionSaleComparison {
  readonly auctionSales = input.required<readonly AuctionSale[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.auctionSales()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.auctionSales().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    total: [...this.compared()].sort(
      (a, b) => (b.total?.amount ?? 0) - (a.total?.amount ?? 0),
    )[0]?.id,
    premium: [...this.compared()].sort(
      (a, b) => (b.premium ?? 0) - (a.premium ?? 0),
    )[0]?.id,
    lots: [...this.compared()].sort((a, b) => (b.lots ?? 0) - (a.lots ?? 0))[0]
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

  protected differs(field: keyof AuctionSale): boolean {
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
  protected readonly AUCTION_SALE_KIND_OPTIONS = AUCTION_SALE_KIND_OPTIONS;
}
