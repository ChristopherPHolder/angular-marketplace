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
  TRAINING_STATUSES,
  Training,
  nextTrainingStatuses,
} from '@marketplace/entities/training/model';

import { TrainingLabel } from '../training-label/training-label';
import { TrainingTitlePipe } from '../training-title-pipe';

/** Tick several trainings to take them out as a table or move them on together. */
@Component({
  selector: 'entity-training-bulk',
  imports: [NumberPipe, TextPipe, TrainingLabel, TrainingTitlePipe],
  templateUrl: './training-bulk.html',
  styleUrl: './training-bulk.scss',
})
export class TrainingBulk {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Training['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.trainings().filter(({ id }) => this.chosen().has(id));
    return TRAINING_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextTrainingStatuses(one).includes(value)),
    );
  });

  protected move(status: Training['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.trainings().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'topic',
      'hours',
      'dueAt',
      'required',
      'passedAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.trainings()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
