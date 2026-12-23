import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SUPPLIER_STATUSES,
  Supplier,
  supplierOption,
} from '@marketplace/entities/supplier/model';

/** Where it stands, in a word and a color: proposed, approved, paused, blocked. */
@Component({
  selector: 'entity-supplier-label',
  imports: [Badge, TextPipe],
  templateUrl: './supplier-label.html',
  styleUrl: './supplier-label.scss',
})
export class SupplierLabel {
  readonly supplier = input.required<Supplier>();

  protected readonly status = computed(() =>
    supplierOption(SUPPLIER_STATUSES, this.supplier().status),
  );
}
