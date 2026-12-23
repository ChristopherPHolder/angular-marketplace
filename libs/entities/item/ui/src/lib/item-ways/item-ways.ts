import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Item } from '@marketplace/entities/item/model';

import { ItemBoard } from '../item-board/item-board';
import { ItemMonth } from '../item-month/item-month';
import { ItemTimeline } from '../item-timeline/item-timeline';
import { ItemComparison } from '../item-comparison/item-comparison';
import { ItemBreakdown } from '../item-breakdown/item-breakdown';
import { ItemFigures } from '../item-figures/item-figures';
import { ItemWall } from '../item-wall/item-wall';
import { ItemListSheet } from '../item-list-sheet/item-list-sheet';
import { ItemBulk } from '../item-bulk/item-bulk';

/** The items of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-item-ways',
  imports: [
    ItemBoard,
    ItemBreakdown,
    ItemBulk,
    ItemComparison,
    ItemFigures,
    ItemListSheet,
    ItemMonth,
    ItemTimeline,
    ItemWall,
    TextPipe,
  ],
  templateUrl: './item-ways.html',
  styleUrl: './item-ways.scss',
})
export class ItemWays {
  readonly items = input.required<readonly Item[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Item['status'];
  }>();

  protected readonly way = signal('list');
}
