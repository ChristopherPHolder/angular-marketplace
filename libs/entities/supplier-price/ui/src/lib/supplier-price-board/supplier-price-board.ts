import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUPPLIER_PRICE_STATUSES,
  SupplierPrice,
} from '@marketplace/entities/supplier-price/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierPriceTitlePipe } from '../supplier-price-title-pipe';

/** Supplier prices in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-supplier-price-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierPriceTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-price-board.html',
  styleUrl: './supplier-price-board.scss',
})
export class SupplierPriceBoard {
  readonly supplierPrices = input.required<readonly SupplierPrice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SUPPLIER_PRICE_STATUSES.map((status) => {
      const all = this.supplierPrices().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.supplierPrices().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
