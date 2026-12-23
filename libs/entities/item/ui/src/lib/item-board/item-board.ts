import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ITEM_KIND_OPTIONS,
  ITEM_STATUSES,
  Item,
} from '@marketplace/entities/item/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ItemTitlePipe } from '../item-title-pipe';

/** Items in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-item-board',
  imports: [
    DatePipe,
    ItemTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './item-board.html',
  styleUrl: './item-board.scss',
})
export class ItemBoard {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ITEM_STATUSES.map((status) => {
      const all = this.items().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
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
}
