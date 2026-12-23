import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Meter } from '@marketplace/design-system/meter';
import { Supplier, supplierScore } from '@marketplace/entities/supplier/model';

/** What people look for in a supplier. Every larger view has it in it. */
@Component({
  selector: 'entity-supplier-highlight',
  imports: [Badge, Meter, NumberPipe, TextPipe],
  templateUrl: './supplier-highlight.html',
  styleUrl: './supplier-highlight.scss',
})
export class SupplierHighlight {
  readonly supplier = input.required<Supplier>();

  protected readonly score = computed(() => supplierScore(this.supplier()));
}
