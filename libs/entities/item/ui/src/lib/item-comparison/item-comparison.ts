import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ITEM_KIND_OPTIONS, Item } from '@marketplace/entities/item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ItemTitlePipe } from '../item-title-pipe';

/** Up to four items next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-item-comparison',
  imports: [
    DatePipe,
    ItemTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './item-comparison.html',
  styleUrl: './item-comparison.scss',
})
export class ItemComparison {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.items()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.items().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    weight: [...this.compared()].sort(
      (a, b) => (b.weight ?? 0) - (a.weight ?? 0),
    )[0]?.id,
    completeness: [...this.compared()].sort(
      (a, b) => (b.completeness ?? 0) - (a.completeness ?? 0),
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

  protected differs(field: keyof Item): boolean {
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
  protected readonly ITEM_KIND_OPTIONS = ITEM_KIND_OPTIONS;
}
