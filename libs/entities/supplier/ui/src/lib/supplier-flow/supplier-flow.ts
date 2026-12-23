import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SUPPLIER_STATUSES,
  Supplier,
  nextSupplierStatuses,
} from '@marketplace/entities/supplier/model';

/** Every status one supplier can have, where it is now and what may come next. */
@Component({
  selector: 'entity-supplier-flow',
  imports: [TextPipe],
  templateUrl: './supplier-flow.html',
  styleUrl: './supplier-flow.scss',
})
export class SupplierFlow {
  readonly supplier = input.required<Supplier>();

  protected readonly looking = linkedSignal(() => this.supplier().status);
  protected readonly steps = computed(() => {
    const next = nextSupplierStatuses(this.supplier());
    return SUPPLIER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.supplier().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSupplierStatuses({
      ...this.supplier(),
      status: this.looking(),
    });
    return SUPPLIER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
