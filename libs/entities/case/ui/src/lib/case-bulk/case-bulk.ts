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
  CASE_STATUSES,
  Case,
  nextCaseStatuses,
} from '@marketplace/entities/case/model';

import { CaseLabel } from '../case-label/case-label';
import { CaseTitlePipe } from '../case-title-pipe';

/** Tick several cases to take them out as a table or move them on together. */
@Component({
  selector: 'entity-case-bulk',
  imports: [CaseLabel, CaseTitlePipe, NumberPipe, TextPipe],
  templateUrl: './case-bulk.html',
  styleUrl: './case-bulk.scss',
})
export class CaseBulk {
  readonly cases = input.required<readonly Case[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Case['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.cases().filter(({ id }) => this.chosen().has(id));
    return CASE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCaseStatuses(one).includes(value)),
    );
  });

  protected move(status: Case['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.cases().map(({ id }) => id)));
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
      'priority',
      'satisfaction',
      'answerBy',
      'openedAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.cases()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
