import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';

/** Everything on record about it. */
@Component({
  selector: 'treasury-flagged-payment-page-facts',
  imports: [ChoicePipe, DatePipe, TextPipe],
  templateUrl: './flagged-payment-page-facts.html',
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class FlaggedPaymentPageFacts {
  readonly abuseReport = input.required<AbuseReport>();
  protected readonly reasonOptions = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly priorityOptions = ABUSE_REPORT_PRIORITY_OPTIONS;
}
