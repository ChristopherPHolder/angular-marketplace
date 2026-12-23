import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  REPORT_SCHEDULE_OPTIONS,
  REPORT_TOPIC_OPTIONS,
  Report,
} from '@marketplace/entities/report/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ReportTitlePipe } from '../report-title-pipe';

/** Up to four reports next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-report-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, ReportTitlePipe, TextPipe],
  templateUrl: './report-comparison.html',
  styleUrl: './report-comparison.scss',
})
export class ReportComparison {
  readonly reports = input.required<readonly Report[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.reports()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.reports().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    rows: [...this.compared()].sort((a, b) => (b.rows ?? 0) - (a.rows ?? 0))[0]
      ?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Report): boolean {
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
  protected readonly REPORT_TOPIC_OPTIONS = REPORT_TOPIC_OPTIONS;
  protected readonly REPORT_SCHEDULE_OPTIONS = REPORT_SCHEDULE_OPTIONS;
}
