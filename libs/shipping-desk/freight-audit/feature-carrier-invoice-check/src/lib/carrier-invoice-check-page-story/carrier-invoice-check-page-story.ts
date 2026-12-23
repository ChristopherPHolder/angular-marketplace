import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  INVOICE_STATUSES,
  Invoice,
  InvoiceStatus,
} from '@marketplace/entities/invoice/model';

const WAY: readonly InvoiceStatus[] = ['draft', 'open', 'paid'];

/** What there is to know about this invoice. */
@Component({
  selector: 'shipping-desk-carrier-invoice-check-page-story',
  imports: [MoneyPipe, NumberPipe, StatusWay, TextPipe],
  template: `<core-status-way
      [status]="invoice().status"
      [statuses]="statuses"
      [way]="way"
    />

    <section>
      <h2>{{ 'What it is for' | text }}</h2>
      <ul class="lines">
        @for (line of invoice().lines; track $index) {
          <li>
            <span class="count">{{ line.quantity | number }} ×</span>
            <strong>{{ line.text }}</strong>
            <span>{{ line.price | money }}</span>
          </li>
        }
      </ul>
    </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .lines li {
      display: grid;
      grid-template-columns: 3.5rem 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .count {
      color: var(--color-text-muted);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
  `,
})
export class CarrierInvoiceCheckPageStory {
  readonly invoice = input.required<Invoice>();

  protected readonly statuses = INVOICE_STATUSES;
  protected readonly way = WAY;
}
