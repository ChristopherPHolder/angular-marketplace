import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SUPPLIER_PRICE_STATUSES,
  SupplierPrice,
  nextSupplierPriceStatuses,
} from '@marketplace/entities/supplier-price/model';

/** Every status one supplier price can have, where it is now and what may come next. */
@Component({
  selector: 'entity-supplier-price-flow',
  imports: [TextPipe],
  templateUrl: './supplier-price-flow.html',
  styleUrl: './supplier-price-flow.scss',
})
export class SupplierPriceFlow {
  readonly supplierPrice = input.required<SupplierPrice>();

  protected readonly looking = linkedSignal(() => this.supplierPrice().status);
  protected readonly steps = computed(() => {
    const next = nextSupplierPriceStatuses(this.supplierPrice());
    return SUPPLIER_PRICE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.supplierPrice().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSupplierPriceStatuses({
      ...this.supplierPrice(),
      status: this.looking(),
    });
    return SUPPLIER_PRICE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
