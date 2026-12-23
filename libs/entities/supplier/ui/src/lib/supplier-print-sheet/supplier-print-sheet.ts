import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

import { SupplierLabel } from '../supplier-label/supplier-label';
import { SupplierTitlePipe } from '../supplier-title-pipe';

/** One supplier on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-supplier-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SupplierLabel,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-print-sheet.html',
  styleUrl: './supplier-print-sheet.scss',
})
export class SupplierPrintSheet {
  readonly supplier = input.required<Supplier>();

  protected print(): void {
    globalThis.print?.();
  }
}
