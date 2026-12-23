import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ITEM_KIND_OPTIONS, Item } from '@marketplace/entities/item/model';

import { ItemTitlePipe } from '../item-title-pipe';

/** Everything about one item beside a list, in groups that fold. */
@Component({
  selector: 'entity-item-detail-panel',
  imports: [DatePipe, ItemTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './item-detail-panel.html',
  styleUrl: './item-detail-panel.scss',
})
export class ItemDetailPanel {
  readonly item = input.required<Item>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ITEM_KIND_OPTIONS = ITEM_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.item().id);
    this.copied.set(true);
  }
}
