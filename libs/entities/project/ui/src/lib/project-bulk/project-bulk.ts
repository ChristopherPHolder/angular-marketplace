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
  PROJECT_STATUSES,
  Project,
  nextProjectStatuses,
} from '@marketplace/entities/project/model';

import { ProjectLabel } from '../project-label/project-label';
import { ProjectTitlePipe } from '../project-title-pipe';

/** Tick several projects to take them out as a table or move them on together. */
@Component({
  selector: 'entity-project-bulk',
  imports: [NumberPipe, ProjectLabel, ProjectTitlePipe, TextPipe],
  templateUrl: './project-bulk.html',
  styleUrl: './project-bulk.scss',
})
export class ProjectBulk {
  readonly projects = input.required<readonly Project[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Project['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.projects().filter(({ id }) => this.chosen().has(id));
    return PROJECT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextProjectStatuses(one).includes(value)),
    );
  });

  protected move(status: Project['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.projects().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'budget',
      'startsAt',
      'spent',
      'progress',
      'dueAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.projects()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
