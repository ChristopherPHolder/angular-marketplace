import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** All supplier prices as one table for paper, with sums below. */
@Component({
  selector: 'entity-supplier-price-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, SupplierPriceTitlePipe, TextPipe],
  templateUrl: './supplier-price-list-sheet.html',
  styleUrl: './supplier-price-list-sheet.scss',
})
export class SupplierPriceListSheet {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.supplierPrices();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      minimumQuantity: all.reduce(
        (total, one) => total + (one.minimumQuantity ?? 0),
        0,
      ),
      deliveryDays: all.reduce(
        (total, one) => total + (one.deliveryDays ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () =>
      this.supplierPrices().find((one) => one.price)?.price?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
