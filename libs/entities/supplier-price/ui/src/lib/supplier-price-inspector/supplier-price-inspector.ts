import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { SupplierPrice } from '@marketplace/entities/supplier-price/model';

import { SupplierPriceDetailPanel } from '../supplier-price-detail-panel/supplier-price-detail-panel';
import { SupplierPricePrintSheet } from '../supplier-price-print-sheet/supplier-price-print-sheet';
import { SupplierPriceQuickEdit } from '../supplier-price-quick-edit/supplier-price-quick-edit';
import { SupplierPriceActivity } from '../supplier-price-activity/supplier-price-activity';
import { SupplierPriceFlow } from '../supplier-price-flow/supplier-price-flow';

/** More ways to look at one supplier price. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-supplier-price-inspector',
  imports: [
    SupplierPriceActivity,
    SupplierPriceDetailPanel,
    SupplierPriceFlow,
    SupplierPricePrintSheet,
    SupplierPriceQuickEdit,
    TextPipe,
  ],
  templateUrl: './supplier-price-inspector.html',
  styleUrl: './supplier-price-inspector.scss',
})
export class SupplierPriceInspector {
  readonly supplierPrice = input.required<SupplierPrice>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<SupplierPrice>>();

  protected readonly way = signal('');
}
