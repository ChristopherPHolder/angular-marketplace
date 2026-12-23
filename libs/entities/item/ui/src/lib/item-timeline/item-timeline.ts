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

/** Items in the order of updated, month by month. */
@Component({
  selector: 'entity-item-timeline',
  imports: [
    DatePipe,
    ItemTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './item-timeline.html',
  styleUrl: './item-timeline.scss',
})
export class ItemTimeline {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.items()
      .filter((one) => one.updatedAt)
      .sort((a, b) => (a.updatedAt ?? '').localeCompare(b.updatedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Item[]>();
    for (const one of dated) {
      const month = (one.updatedAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ITEM_KIND_OPTIONS = ITEM_KIND_OPTIONS;
}
