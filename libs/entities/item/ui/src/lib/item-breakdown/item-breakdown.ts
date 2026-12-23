import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ITEM_KIND_OPTIONS,
  ITEM_STATUSES,
  Item,
} from '@marketplace/entities/item/model';

/** How many items there are of each kind and what they add up to. */
@Component({
  selector: 'entity-item-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './item-breakdown.html',
  styleUrl: './item-breakdown.scss',
})
export class ItemBreakdown {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? ITEM_STATUSES : ITEM_KIND_OPTIONS;
    const all = this.items();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.items().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
