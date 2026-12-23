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
  EXPERIMENT_STATUSES,
  Experiment,
  nextExperimentStatuses,
} from '@marketplace/entities/experiment/model';

import { ExperimentLabel } from '../experiment-label/experiment-label';
import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** Tick several experiments to take them out as a table or move them on together. */
@Component({
  selector: 'entity-experiment-bulk',
  imports: [ExperimentLabel, ExperimentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './experiment-bulk.html',
  styleUrl: './experiment-bulk.scss',
})
export class ExperimentBulk {
  readonly experiments = input.required<readonly Experiment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Experiment['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.experiments().filter(({ id }) => this.chosen().has(id));
    return EXPERIMENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextExperimentStatuses(one).includes(value)),
    );
  });

  protected move(status: Experiment['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.experiments().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'lift',
      'startedAt',
      'share',
      'name',
      'measure',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.experiments()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
