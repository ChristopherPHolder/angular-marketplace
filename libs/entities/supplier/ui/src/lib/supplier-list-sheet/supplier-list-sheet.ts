import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** All suppliers as one table for paper, with sums below. */
@Component({
  selector: 'entity-supplier-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, SupplierTitlePipe, TextPipe],
  templateUrl: './supplier-list-sheet.html',
  styleUrl: './supplier-list-sheet.scss',
})
export class SupplierListSheet {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.suppliers();
    return {
      minimumOrder: all.reduce(
        (total, one) => total + (one.minimumOrder?.amount ?? 0),
        0,
      ),
      deliveryDays: all.reduce(
        (total, one) => total + (one.deliveryDays ?? 0),
        0,
      ),
      paymentDays: all.reduce(
        (total, one) => total + (one.paymentDays ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () =>
      this.suppliers().find((one) => one.minimumOrder)?.minimumOrder
        ?.currency ?? 'EUR',
  );

  protected print(): void {
    globalThis.print?.();
  }
}
