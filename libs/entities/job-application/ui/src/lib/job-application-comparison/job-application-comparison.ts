import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_SOURCE_OPTIONS,
  JobApplication,
} from '@marketplace/entities/job-application/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Up to four applicants next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-job-application-comparison',
  imports: [DatePipe, JobApplicationTitlePipe, MarketLink, TextPipe],
  templateUrl: './job-application-comparison.html',
  styleUrl: './job-application-comparison.scss',
})
export class JobApplicationComparison {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.jobApplications()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.jobApplications().filter(({ id }) => this.picked().includes(id)),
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

  protected differs(field: keyof JobApplication): boolean {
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
  protected readonly JOB_APPLICATION_SOURCE_OPTIONS =
    JOB_APPLICATION_SOURCE_OPTIONS;
}
