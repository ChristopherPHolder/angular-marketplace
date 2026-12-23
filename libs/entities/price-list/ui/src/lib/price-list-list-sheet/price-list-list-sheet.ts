import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

import { PriceListTitlePipe } from '../price-list-title-pipe';

/** All price lists as one table for paper, with sums below. */
@Component({
  selector: 'entity-price-list-list-sheet',
  imports: [DatePipe, NumberPipe, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-list-sheet.html',
  styleUrl: './price-list-list-sheet.scss',
})
export class PriceListListSheet {
  readonly priceLists = input.required<readonly PriceList[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected print(): void {
    globalThis.print?.();
  }
}
