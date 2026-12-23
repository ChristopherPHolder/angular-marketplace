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
  FORM_ANSWER_STATUSES,
  FormAnswer,
  nextFormAnswerStatuses,
} from '@marketplace/entities/form-answer/model';

import { FormAnswerLabel } from '../form-answer-label/form-answer-label';
import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** Tick several answers to take them out as a table or move them on together. */
@Component({
  selector: 'entity-form-answer-bulk',
  imports: [FormAnswerLabel, FormAnswerTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-answer-bulk.html',
  styleUrl: './form-answer-bulk.scss',
})
export class FormAnswerBulk {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: FormAnswer['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.formAnswers().filter(({ id }) => this.chosen().has(id));
    return FORM_ANSWER_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextFormAnswerStatuses(one).includes(value)),
    );
  });

  protected move(status: FormAnswer['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.formAnswers().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'place',
      'seconds',
      'sentAt',
      'from',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.formAnswers()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
