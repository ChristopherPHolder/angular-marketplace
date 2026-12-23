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
  INCIDENT_STATUSES,
  Incident,
  nextIncidentStatuses,
} from '@marketplace/entities/incident/model';

import { IncidentLabel } from '../incident-label/incident-label';
import { IncidentTitlePipe } from '../incident-title-pipe';

/** Tick several incidents to take them out as a table or move them on together. */
@Component({
  selector: 'entity-incident-bulk',
  imports: [IncidentLabel, IncidentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './incident-bulk.html',
  styleUrl: './incident-bulk.scss',
})
export class IncidentBulk {
  readonly incidents = input.required<readonly Incident[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Incident['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.incidents().filter(({ id }) => this.chosen().has(id));
    return INCIDENT_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextIncidentStatuses(one).includes(value)),
    );
  });

  protected move(status: Incident['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.incidents().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'severity',
      'area',
      'startedAt',
      'resolvedAt',
      'title',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.incidents()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
