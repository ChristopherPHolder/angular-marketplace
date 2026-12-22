import { Component, input } from '@angular/core';
import { DatePipe, MoneyPipe } from '@marketplace/core/localization/ui';
import { ServiceRecordsRecord } from '../service-records-record';

/** The first one large, because it says the most, and the others below it. */
@Component({
  selector: 'listing-service-records-full',
  imports: [DatePipe, MoneyPipe],
  template: `<ol>
    @for (row of rows(); track $index) {
      <li [class.first]="$first">
        <strong>{{ row.work }}</strong>
        <p>
          <span
            ><time [attr.datetime]="row.day">{{ row.day | date }}</time></span
          >
          <span>{{ row.by }}</span>
          <span>{{ { amount: row.cost, currency: currency() } | money }}</span>
        </p>
      </li>
    }
  </ol>`,
  styles: `
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: calc(var(--space) * 1) calc(var(--space) * 5);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    .first {
      display: block;
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    .first strong {
      font: 600 1.25rem var(--font-heading);
    }
    p {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 4);
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ServiceRecordsFull {
  readonly rows = input.required<readonly ServiceRecordsRecord[]>();
  readonly currency = input.required<string>();
}
