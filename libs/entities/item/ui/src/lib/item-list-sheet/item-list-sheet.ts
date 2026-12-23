import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ITEM_KIND_OPTIONS, Item } from '@marketplace/entities/item/model';

import { ItemTitlePipe } from '../item-title-pipe';

/** All items as one table for paper, with sums below. */
@Component({
  selector: 'entity-item-list-sheet',
  imports: [DatePipe, ItemTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './item-list-sheet.html',
  styleUrl: './item-list-sheet.scss',
})
export class ItemListSheet {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.items();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      weight: all.reduce((total, one) => total + (one.weight ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.items().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ITEM_KIND_OPTIONS = ITEM_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
