import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SUPPLIER_PRICE_STATUSES,
  SupplierPrice,
  supplierPriceOption,
} from '@marketplace/entities/supplier-price/model';

/** Where it stands, in a word and a color: asked for, offered, agreed, no longer valid. */
@Component({
  selector: 'entity-supplier-price-label',
  imports: [Badge, TextPipe],
  templateUrl: './supplier-price-label.html',
  styleUrl: './supplier-price-label.scss',
})
export class SupplierPriceLabel {
  readonly supplierPrice = input.required<SupplierPrice>();

  protected readonly status = computed(() =>
    supplierPriceOption(SUPPLIER_PRICE_STATUSES, this.supplierPrice().status),
  );
}
