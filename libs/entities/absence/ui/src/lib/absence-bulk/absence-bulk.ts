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
  ABSENCE_STATUSES,
  Absence,
  nextAbsenceStatuses,
} from '@marketplace/entities/absence/model';

import { AbsenceLabel } from '../absence-label/absence-label';
import { AbsenceTitlePipe } from '../absence-title-pipe';

/** Tick several absences to take them out as a table or move them on together. */
@Component({
  selector: 'entity-absence-bulk',
  imports: [AbsenceLabel, AbsenceTitlePipe, NumberPipe, TextPipe],
  templateUrl: './absence-bulk.html',
  styleUrl: './absence-bulk.scss',
})
export class AbsenceBulk {
  readonly absences = input.required<readonly Absence[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Absence['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.absences().filter(({ id }) => this.chosen().has(id));
    return ABSENCE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextAbsenceStatuses(one).includes(value)),
    );
  });

  protected move(status: Absence['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.absences().map(({ id }) => id)));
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
      'from',
      'until',
      'halfDay',
      'summary',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.absences()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
