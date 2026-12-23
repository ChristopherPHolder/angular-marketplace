import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

/** The few things about one question that change often, without its whole form. */
@Component({
  selector: 'entity-question-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './question-quick-edit.html',
  styleUrl: './question-quick-edit.scss',
})
export class QuestionQuickEdit {
  readonly question = input.required<Question>();
  /** Only what was changed. */
  readonly saved = output<Partial<Question>>();

  private readonly start = computed(() => ({
    text: this.question().text ?? '',
    answer: this.question().answer ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      text: String(draft['text']),
      answer: String(draft['answer']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
