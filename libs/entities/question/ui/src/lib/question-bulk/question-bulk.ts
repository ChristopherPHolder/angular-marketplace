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
  QUESTION_STATUSES,
  Question,
  nextQuestionStatuses,
} from '@marketplace/entities/question/model';

import { QuestionLabel } from '../question-label/question-label';
import { QuestionTitlePipe } from '../question-title-pipe';

/** Tick several questions to take them out as a table or move them on together. */
@Component({
  selector: 'entity-question-bulk',
  imports: [NumberPipe, QuestionLabel, QuestionTitlePipe, TextPipe],
  templateUrl: './question-bulk.html',
  styleUrl: './question-bulk.scss',
})
export class QuestionBulk {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Question['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.questions().filter(({ id }) => this.chosen().has(id));
    return QUESTION_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextQuestionStatuses(one).includes(value)),
    );
  });

  protected move(status: Question['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.questions().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'helpful',
      'askedAt',
      'answeredAt',
      'text',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.questions()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
