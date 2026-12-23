import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SELLER_KIND_OPTIONS,
  Seller,
} from '@marketplace/entities/seller/model';

import { SellerLabel } from '../seller-label/seller-label';
import { SellerTitlePipe } from '../seller-title-pipe';

/** One seller on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-seller-print-sheet',
  imports: [DatePipe, NumberPipe, SellerLabel, SellerTitlePipe, TextPipe],
  templateUrl: './seller-print-sheet.html',
  styleUrl: './seller-print-sheet.scss',
})
export class SellerPrintSheet {
  readonly seller = input.required<Seller>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SELLER_KIND_OPTIONS = SELLER_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
