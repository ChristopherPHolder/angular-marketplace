import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  ABUSE_REPORT_STATUSES,
  AbuseReport,
  AbuseReportStatus,
} from '@marketplace/entities/abuse-report/model';

const WAY: readonly AbuseReportStatus[] = [
  'open',
  'investigating',
  'action-taken',
];

/** What there is to know about this report. */
@Component({
  selector: 'treasury-flagged-payment-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="abuseReport().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'What happened' | text }}</h2>
      <p>{{ abuseReport().description }}</p>
    </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class FlaggedPaymentPageStory {
  readonly abuseReport = input.required<AbuseReport>();

  protected readonly statuses = ABUSE_REPORT_STATUSES;
  protected readonly way = WAY;
}
