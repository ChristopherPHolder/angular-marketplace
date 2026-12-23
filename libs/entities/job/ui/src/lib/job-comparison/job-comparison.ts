import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  JOB_KIND_OPTIONS,
  JOB_LEVEL_OPTIONS,
  JOB_TEAM_OPTIONS,
  JOB_WORKPLACE_OPTIONS,
  Job,
} from '@marketplace/entities/job/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobTitlePipe } from '../job-title-pipe';

/** Up to four jobs next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-job-comparison',
  imports: [
    DatePipe,
    JobTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './job-comparison.html',
  styleUrl: './job-comparison.scss',
})
export class JobComparison {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.jobs()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.jobs().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    payFrom: [...this.compared()].sort(
      (a, b) => (b.payFrom?.amount ?? 0) - (a.payFrom?.amount ?? 0),
    )[0]?.id,
    payTo: [...this.compared()].sort(
      (a, b) => (b.payTo?.amount ?? 0) - (a.payTo?.amount ?? 0),
    )[0]?.id,
    hours: [...this.compared()].sort(
      (a, b) => (b.hours ?? 0) - (a.hours ?? 0),
    )[0]?.id,
    places: [...this.compared()].sort(
      (a, b) => (b.places ?? 0) - (a.places ?? 0),
    )[0]?.id,
    applicants: [...this.compared()].sort(
      (a, b) => (b.applicants ?? 0) - (a.applicants ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Job): boolean {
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
  protected readonly JOB_TEAM_OPTIONS = JOB_TEAM_OPTIONS;
  protected readonly JOB_KIND_OPTIONS = JOB_KIND_OPTIONS;
  protected readonly JOB_WORKPLACE_OPTIONS = JOB_WORKPLACE_OPTIONS;
  protected readonly JOB_LEVEL_OPTIONS = JOB_LEVEL_OPTIONS;
}
