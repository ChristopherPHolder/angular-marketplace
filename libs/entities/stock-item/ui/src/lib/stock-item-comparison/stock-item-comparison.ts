import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StockItemTitlePipe } from '../stock-item-title-pipe';

/** Up to four stock next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-stock-item-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    StockItemTitlePipe,
    TextPipe,
  ],
  templateUrl: './stock-item-comparison.html',
  styleUrl: './stock-item-comparison.scss',
})
export class StockItemComparison {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.stockItems()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.stockItems().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    unitCost: [...this.compared()].sort(
      (a, b) => (b.unitCost?.amount ?? 0) - (a.unitCost?.amount ?? 0),
    )[0]?.id,
    quantity: [...this.compared()].sort(
      (a, b) => (b.quantity ?? 0) - (a.quantity ?? 0),
    )[0]?.id,
    reserved: [...this.compared()].sort(
      (a, b) => (b.reserved ?? 0) - (a.reserved ?? 0),
    )[0]?.id,
    onOrder: [...this.compared()].sort(
      (a, b) => (b.onOrder ?? 0) - (a.onOrder ?? 0),
    )[0]?.id,
    reorderAt: [...this.compared()].sort(
      (a, b) => (b.reorderAt ?? 0) - (a.reorderAt ?? 0),
    )[0]?.id,
    reorderTo: [...this.compared()].sort(
      (a, b) => (b.reorderTo ?? 0) - (a.reorderTo ?? 0),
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

  protected differs(field: keyof StockItem): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
