import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Invoice } from '@marketplace/entities/invoice/model';

import { InvoiceBoard } from '../invoice-board/invoice-board';
import { InvoiceMonth } from '../invoice-month/invoice-month';
import { InvoiceTimeline } from '../invoice-timeline/invoice-timeline';
import { InvoiceComparison } from '../invoice-comparison/invoice-comparison';
import { InvoiceBreakdown } from '../invoice-breakdown/invoice-breakdown';
import { InvoiceFigures } from '../invoice-figures/invoice-figures';
import { InvoiceListSheet } from '../invoice-list-sheet/invoice-list-sheet';
import { InvoiceBulk } from '../invoice-bulk/invoice-bulk';

/** The invoices of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-invoice-ways',
  imports: [
    InvoiceBoard,
    InvoiceBreakdown,
    InvoiceBulk,
    InvoiceComparison,
    InvoiceFigures,
    InvoiceListSheet,
    InvoiceMonth,
    InvoiceTimeline,
    TextPipe,
  ],
  templateUrl: './invoice-ways.html',
  styleUrl: './invoice-ways.scss',
})
export class InvoiceWays {
  readonly invoices = input.required<readonly Invoice[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Invoice['status'];
  }>();

  protected readonly way = signal('list');
}
