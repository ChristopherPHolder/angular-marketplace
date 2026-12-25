import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Invoice } from '@marketplace/entities/invoice/model';

/** What it is for, line by line. */
@Component({
  selector: 'entity-invoice-inside',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  template: `<h2>{{ 'What it is for' | text }}</h2>
    <ul>
      @for (line of invoice().lines; track $index) {
        <li>
          <span class="count">{{ line.quantity | number }} ×</span>
          <strong>{{ line.text }}</strong>
          <span>{{ line.price | money }}</span>
        </li>
      }
    </ul>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 3.5rem 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    .count {
      color: var(--color-text-muted);
    }
  `,
})
export class InvoiceInside {
  readonly invoice = input.required<Invoice>();
}
