import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Invoice } from '@marketplace/entities/invoice/model';

import { InvoiceDetailPanel } from '../invoice-detail-panel/invoice-detail-panel';
import { InvoicePrintSheet } from '../invoice-print-sheet/invoice-print-sheet';
import { InvoiceQuickEdit } from '../invoice-quick-edit/invoice-quick-edit';
import { InvoiceActivity } from '../invoice-activity/invoice-activity';
import { InvoiceFlow } from '../invoice-flow/invoice-flow';

/** More ways to look at one invoice. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-invoice-inspector',
  imports: [
    InvoiceActivity,
    InvoiceDetailPanel,
    InvoiceFlow,
    InvoicePrintSheet,
    InvoiceQuickEdit,
    TextPipe,
  ],
  templateUrl: './invoice-inspector.html',
  styleUrl: './invoice-inspector.scss',
})
export class InvoiceInspector {
  readonly invoice = input.required<Invoice>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Invoice>>();

  protected readonly way = signal('');
}
