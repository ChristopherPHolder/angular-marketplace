import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { ServiceRecordsRecord } from '../service-records-record';

/** A box for each, beside each other where they fit. */
@Component({
  selector: 'listing-service-records-cards',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './service-records-cards.html',
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    h3 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.0625rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    dl div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      text-align: end;
    }
  `,
})
export class ServiceRecordsCards {
  readonly rows = input.required<readonly ServiceRecordsRecord[]>();
  readonly currency = input.required<string>();
}
