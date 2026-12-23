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
  WORKFLOW_RUN_STATUSES,
  WorkflowRun,
  nextWorkflowRunStatuses,
} from '@marketplace/entities/workflow-run/model';

import { WorkflowRunLabel } from '../workflow-run-label/workflow-run-label';
import { WorkflowRunTitlePipe } from '../workflow-run-title-pipe';

/** Tick several runs to take them out as a table or move them on together. */
@Component({
  selector: 'entity-workflow-run-bulk',
  imports: [NumberPipe, TextPipe, WorkflowRunLabel, WorkflowRunTitlePipe],
  templateUrl: './workflow-run-bulk.html',
  styleUrl: './workflow-run-bulk.scss',
})
export class WorkflowRunBulk {
  readonly workflowRuns = input.required<readonly WorkflowRun[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: WorkflowRun['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.workflowRuns().filter(({ id }) =>
      this.chosen().has(id),
    );
    return WORKFLOW_RUN_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextWorkflowRunStatuses(one).includes(value)),
    );
  });

  protected move(status: WorkflowRun['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.workflowRuns().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'version',
      'startedAt',
      'isTest',
      'depth',
      'resumeAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.workflowRuns()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
