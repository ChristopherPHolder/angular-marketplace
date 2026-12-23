import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUPPLIER_STATUSES,
  Supplier,
} from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** Suppliers in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-supplier-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SupplierTitlePipe,
    TextPipe,
  ],
  templateUrl: './supplier-board.html',
  styleUrl: './supplier-board.scss',
})
export class SupplierBoard {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SUPPLIER_STATUSES.map((status) => {
      const all = this.suppliers().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce(
          (total, one) => total + (one.minimumOrder?.amount ?? 0),
          0,
        ),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.suppliers().find((one) => one.minimumOrder)?.minimumOrder
        ?.currency ?? 'EUR',
  );
}
