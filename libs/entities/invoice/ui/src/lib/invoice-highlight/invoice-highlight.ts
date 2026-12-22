import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Invoice } from '@marketplace/entities/invoice/model';

/** What people look for in an invoice. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-invoice-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './invoice-highlight.html',
  styleUrl: './invoice-highlight.scss',
})
export class InvoiceHighlight {
  readonly invoice = input.required<Invoice>();
}
