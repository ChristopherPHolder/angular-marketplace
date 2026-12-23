import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

import { PriceListBoard } from '../price-list-board/price-list-board';
import { PriceListMonth } from '../price-list-month/price-list-month';
import { PriceListTimeline } from '../price-list-timeline/price-list-timeline';
import { PriceListComparison } from '../price-list-comparison/price-list-comparison';
import { PriceListBreakdown } from '../price-list-breakdown/price-list-breakdown';
import { PriceListListSheet } from '../price-list-list-sheet/price-list-list-sheet';
import { PriceListBulk } from '../price-list-bulk/price-list-bulk';

/** The price lists of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-price-list-ways',
  imports: [
    PriceListBoard,
    PriceListBreakdown,
    PriceListBulk,
    PriceListComparison,
    PriceListListSheet,
    PriceListMonth,
    PriceListTimeline,
    TextPipe,
  ],
  templateUrl: './price-list-ways.html',
  styleUrl: './price-list-ways.scss',
})
export class PriceListWays {
  readonly priceLists = input.required<readonly PriceList[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: PriceList['status'];
  }>();

  protected readonly way = signal('list');
}
