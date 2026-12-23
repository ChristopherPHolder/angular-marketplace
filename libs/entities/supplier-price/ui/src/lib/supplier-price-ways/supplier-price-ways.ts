import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

import { SupplierPriceBoard } from '../supplier-price-board/supplier-price-board';
import { SupplierPriceMonth } from '../supplier-price-month/supplier-price-month';
import { SupplierPriceTimeline } from '../supplier-price-timeline/supplier-price-timeline';
import { SupplierPriceComparison } from '../supplier-price-comparison/supplier-price-comparison';
import { SupplierPriceBreakdown } from '../supplier-price-breakdown/supplier-price-breakdown';
import { SupplierPriceFigures } from '../supplier-price-figures/supplier-price-figures';
import { SupplierPriceListSheet } from '../supplier-price-list-sheet/supplier-price-list-sheet';
import { SupplierPriceBulk } from '../supplier-price-bulk/supplier-price-bulk';

/** The supplier prices of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-supplier-price-ways',
  imports: [
    SupplierPriceBoard,
    SupplierPriceBreakdown,
    SupplierPriceBulk,
    SupplierPriceComparison,
    SupplierPriceFigures,
    SupplierPriceListSheet,
    SupplierPriceMonth,
    SupplierPriceTimeline,
    TextPipe,
  ],
  templateUrl: './supplier-price-ways.html',
  styleUrl: './supplier-price-ways.scss',
})
export class SupplierPriceWays {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: SupplierPrice['status'];
  }>();

  protected readonly way = signal('list');
}
