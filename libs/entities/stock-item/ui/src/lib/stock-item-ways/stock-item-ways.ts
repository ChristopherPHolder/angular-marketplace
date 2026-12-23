import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { StockItem } from '@marketplace/entities/stock-item/model';

import { StockItemBoard } from '../stock-item-board/stock-item-board';
import { StockItemMonth } from '../stock-item-month/stock-item-month';
import { StockItemTimeline } from '../stock-item-timeline/stock-item-timeline';
import { StockItemComparison } from '../stock-item-comparison/stock-item-comparison';
import { StockItemBreakdown } from '../stock-item-breakdown/stock-item-breakdown';
import { StockItemFigures } from '../stock-item-figures/stock-item-figures';
import { StockItemListSheet } from '../stock-item-list-sheet/stock-item-list-sheet';
import { StockItemBulk } from '../stock-item-bulk/stock-item-bulk';

/** The stock of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-stock-item-ways',
  imports: [
    StockItemBoard,
    StockItemBreakdown,
    StockItemBulk,
    StockItemComparison,
    StockItemFigures,
    StockItemListSheet,
    StockItemMonth,
    StockItemTimeline,
    TextPipe,
  ],
  templateUrl: './stock-item-ways.html',
  styleUrl: './stock-item-ways.scss',
})
export class StockItemWays {
  readonly stockItems = input.required<readonly StockItem[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: StockItem['status'];
  }>();

  protected readonly way = signal('list');
}
