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
  JOB_STATUSES,
  Job,
  nextJobStatuses,
} from '@marketplace/entities/job/model';

import { JobLabel } from '../job-label/job-label';
import { JobTitlePipe } from '../job-title-pipe';

/** Tick several jobs to take them out as a table or move them on together. */
@Component({
  selector: 'entity-job-bulk',
  imports: [JobLabel, JobTitlePipe, NumberPipe, TextPipe],
  templateUrl: './job-bulk.html',
  styleUrl: './job-bulk.scss',
})
export class JobBulk {
  readonly jobs = input.required<readonly Job[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Job['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.jobs().filter(({ id }) => this.chosen().has(id));
    return JOB_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextJobStatuses(one).includes(value)),
    );
  });

  protected move(status: Job['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.jobs().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'team',
      'kind',
      'payFrom',
      'startsAt',
      'workplace',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.jobs()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
