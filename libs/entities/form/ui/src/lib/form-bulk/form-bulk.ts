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
  FORM_STATUSES,
  Form,
  nextFormStatuses,
} from '@marketplace/entities/form/model';

import { FormLabel } from '../form-label/form-label';
import { FormTitlePipe } from '../form-title-pipe';

/** Tick several forms to take them out as a table or move them on together. */
@Component({
  selector: 'entity-form-bulk',
  imports: [FormLabel, FormTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-bulk.html',
  styleUrl: './form-bulk.scss',
})
export class FormBulk {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Form['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.forms().filter(({ id }) => this.chosen().has(id));
    return FORM_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextFormStatuses(one).includes(value)),
    );
  });

  protected move(status: Form['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.forms().map(({ id }) => id)));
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
      'most',
      'opensAt',
      'needsAccount',
      'once',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.forms()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
