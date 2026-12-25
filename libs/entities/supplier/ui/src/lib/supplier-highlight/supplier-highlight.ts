import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Meter } from '@marketplace/design-system/meter';
import { Supplier, supplierScore } from '@marketplace/entities/supplier/model';

/** What people look for in a supplier. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-supplier-highlight',
  imports: [Badge, Meter, NumberPipe, TextPipe],
  templateUrl: './supplier-highlight.html',
})
export class SupplierHighlight {
  readonly supplier = input.required<Supplier>();

  protected readonly score = computed(() => supplierScore(this.supplier()));
}
