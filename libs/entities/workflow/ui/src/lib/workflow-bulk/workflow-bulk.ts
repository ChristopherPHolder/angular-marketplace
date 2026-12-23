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
  WORKFLOW_STATUSES,
  Workflow,
  nextWorkflowStatuses,
} from '@marketplace/entities/workflow/model';

import { WorkflowLabel } from '../workflow-label/workflow-label';
import { WorkflowTitlePipe } from '../workflow-title-pipe';

/** Tick several workflows to take them out as a table or move them on together. */
@Component({
  selector: 'entity-workflow-bulk',
  imports: [NumberPipe, TextPipe, WorkflowLabel, WorkflowTitlePipe],
  templateUrl: './workflow-bulk.html',
  styleUrl: './workflow-bulk.scss',
})
export class WorkflowBulk {
  readonly workflows = input.required<readonly Workflow[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Workflow['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.workflows().filter(({ id }) => this.chosen().has(id));
    return WORKFLOW_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextWorkflowStatuses(one).includes(value)),
    );
  });

  protected move(status: Workflow['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.workflows().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'team',
      'limitPerHour',
      'lastRunAt',
      'minutesSaved',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.workflows()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
