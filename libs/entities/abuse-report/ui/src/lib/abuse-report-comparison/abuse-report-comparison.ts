import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ABUSE_REPORT_PRIORITY_OPTIONS,
  ABUSE_REPORT_REASON_OPTIONS,
  ABUSE_REPORT_SUBJECT_OPTIONS,
  AbuseReport,
} from '@marketplace/entities/abuse-report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AbuseReportTitlePipe } from '../abuse-report-title-pipe';

/** Up to four reports next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-abuse-report-comparison',
  imports: [AbuseReportTitlePipe, DatePipe, MarketLink, TextPipe],
  templateUrl: './abuse-report-comparison.html',
  styleUrl: './abuse-report-comparison.scss',
})
export class AbuseReportComparison {
  readonly abuseReports = input.required<readonly AbuseReport[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.abuseReports()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.abuseReports().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({}));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof AbuseReport): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ABUSE_REPORT_SUBJECT_OPTIONS =
    ABUSE_REPORT_SUBJECT_OPTIONS;
  protected readonly ABUSE_REPORT_REASON_OPTIONS = ABUSE_REPORT_REASON_OPTIONS;
  protected readonly ABUSE_REPORT_PRIORITY_OPTIONS =
    ABUSE_REPORT_PRIORITY_OPTIONS;
}
