import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

/** What people look for in a supplier price. Every larger view has it in it. */
@Component({
  selector: 'entity-supplier-price-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './supplier-price-highlight.html',
  styleUrl: './supplier-price-highlight.scss',
})
export class SupplierPriceHighlight {
  readonly supplierPrice = input.required<SupplierPrice>();
}
