import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Invoice } from '@marketplace/entities/invoice/model';

/** What people look for in an invoice. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-invoice-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './invoice-highlight.html',
  styleUrl: './invoice-highlight.scss',
})
export class InvoiceHighlight {
  readonly invoice = input.required<Invoice>();
}
