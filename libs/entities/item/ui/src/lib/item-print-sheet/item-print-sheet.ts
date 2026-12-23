import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ITEM_KIND_OPTIONS, Item } from '@marketplace/entities/item/model';

import { ItemLabel } from '../item-label/item-label';
import { ItemTitlePipe } from '../item-title-pipe';

/** One item on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-item-print-sheet',
  imports: [
    DatePipe,
    ItemLabel,
    ItemTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './item-print-sheet.html',
  styleUrl: './item-print-sheet.scss',
})
export class ItemPrintSheet {
  readonly item = input.required<Item>();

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
