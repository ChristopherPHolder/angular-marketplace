import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  JOB_APPLICATION_STATUSES,
  JobApplication,
  nextJobApplicationStatuses,
} from '@marketplace/entities/job-application/model';

import { JobApplicationLabel } from '../job-application-label/job-application-label';
import { JobApplicationTitlePipe } from '../job-application-title-pipe';

/** Tick several applicants to take them out as a table or move them on together. */
@Component({
  selector: 'entity-job-application-bulk',
  imports: [JobApplicationLabel, JobApplicationTitlePipe, NumberPipe, TextPipe],
  templateUrl: './job-application-bulk.html',
  styleUrl: './job-application-bulk.scss',
})
export class JobApplicationBulk {
  readonly jobApplications = input.required<readonly JobApplication[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: JobApplication['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.jobApplications().filter(({ id }) =>
      this.chosen().has(id),
    );
    return JOB_APPLICATION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextJobApplicationStatuses(one).includes(value)),
    );
  });

  protected move(status: JobApplication['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.jobApplications().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'source',
      'appliedAt',
      'mayKeep',
      'updatedAt',
      'deleteAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.jobApplications()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
