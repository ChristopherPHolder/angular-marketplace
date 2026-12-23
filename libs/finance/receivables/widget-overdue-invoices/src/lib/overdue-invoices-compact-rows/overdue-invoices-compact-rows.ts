import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Invoice } from '@marketplace/entities/invoice/model';
import { InvoiceRow } from '@marketplace/entities/invoice/ui';
import { OverdueInvoicesOptions } from '../overdue-invoices-options';

/** Many in little space. */
@Component({
  selector: 'finance-overdue-invoices-compact-rows',
  imports: [InvoiceRow, TextPipe],
  template: `<ul class="items" [attr.aria-label]="options().title | text">
    @for (item of invoices(); track item.id) {
      <li>
        <entity-invoice-row
          [invoice]="item"
          [link]="'finance/receivables/open-invoice/' + item.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    :host {
      display: block;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
})
export class OverdueInvoicesCompactRows {
  readonly options = input.required<OverdueInvoicesOptions>();
  readonly invoices = input.required<readonly Invoice[]>();
}
