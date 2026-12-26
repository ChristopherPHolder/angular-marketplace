import { Component, computed, input } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ABUSE_REPORT_KIND,
  ABUSE_REPORT_REASON_OPTIONS,
} from '@marketplace/entities/abuse-report/model';
import {
  ReportCase,
  ReporterRecord,
} from '@marketplace/operations/reported/util';

/** What people said, who they are, and how often they were right before. */
@Component({
  selector: 'operations-said-about',
  imports: [Badge, ChoicePipe, DatePipe, TextPipe],
  template: `<ol>
    @for (one of said(); track one.report.id) {
      <li [class.over]="!one.isOpen">
        <p class="who">
          <strong>{{ one.report.reportedByName }}</strong>
          @if (one.record.trust === 'often-right') {
            <ds-badge size="small" tone="success">{{
              'Usually right' | text
            }}</ds-badge>
          } @else if (one.record.trust === 'often-wrong') {
            <ds-badge size="small" tone="warning">{{
              'Usually wrong' | text
            }}</ds-badge>
          }
          <time [attr.datetime]="one.report.reportedAt">{{
            one.report.reportedAt | date
          }}</time>
        </p>
        <p>
          <strong>{{ one.report.reason | choice: reasons }}:</strong>
          {{ one.report.description }}
        </p>
        @if (one.record.right + one.record.wrong) {
          <p class="record">
            {{
              'Reported before: {right} times right, {wrong} times wrong'
                | text: { right: one.record.right, wrong: one.record.wrong }
            }}
          </p>
        }
        @if (one.report.decision; as decision) {
          <p class="record">
            {{ 'Decided: {what}' | text: { what: decision | text } }}
          </p>
        }
      </li>
    }
  </ol>`,
  styleUrl: './said-about.scss',
})
export class SaidAbout {
  readonly case = input.required<ReportCase>();
  /** Unknown until they are loaded. */
  readonly recordOf = input<(personId: string) => ReporterRecord>();

  protected readonly reasons = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly said = computed(() =>
    this.case().reports.map((report) => ({
      report,
      isOpen: ABUSE_REPORT_KIND.isOpen(report),
      record: this.recordOf()?.(report.reportedById) ?? {
        right: 0,
        wrong: 0,
        trust: 'unknown' as const,
      },
    })),
  );
}
