import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';

import { SupplierDetailPanel } from '../supplier-detail-panel/supplier-detail-panel';
import { SupplierPrintSheet } from '../supplier-print-sheet/supplier-print-sheet';
import { SupplierQuickEdit } from '../supplier-quick-edit/supplier-quick-edit';
import { SupplierActivity } from '../supplier-activity/supplier-activity';
import { SupplierFlow } from '../supplier-flow/supplier-flow';

/** More ways to look at one supplier. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-supplier-inspector',
  imports: [
    SupplierActivity,
    SupplierDetailPanel,
    SupplierFlow,
    SupplierPrintSheet,
    SupplierQuickEdit,
    TextPipe,
  ],
  templateUrl: './supplier-inspector.html',
  styleUrl: './supplier-inspector.scss',
})
export class SupplierInspector {
  readonly supplier = input.required<Supplier>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Supplier>>();

  protected readonly way = signal('');
}
