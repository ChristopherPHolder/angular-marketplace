import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

import { SupplierPriceLabel } from '../supplier-price-label/supplier-price-label';
import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** One supplier price on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-supplier-price-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-print-sheet.html',
  styleUrl: './supplier-price-print-sheet.scss',
})
export class SupplierPricePrintSheet {
  readonly supplierPrice = input.required<SupplierPrice>();

  protected print(): void {
    globalThis.print?.();
  }
}
