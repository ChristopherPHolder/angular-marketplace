import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PriceList } from '@marketplace/entities/price-list/model';

import { PriceListLabel } from '../price-list-label/price-list-label';
import { PriceListTitlePipe } from '../price-list-title-pipe';

/** One price list on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-price-list-print-sheet',
  imports: [DatePipe, NumberPipe, PriceListLabel, PriceListTitlePipe, TextPipe],
  templateUrl: './price-list-print-sheet.html',
  styleUrl: './price-list-print-sheet.scss',
})
export class PriceListPrintSheet {
  readonly priceList = input.required<PriceList>();

  protected print(): void {
    globalThis.print?.();
  }
}
