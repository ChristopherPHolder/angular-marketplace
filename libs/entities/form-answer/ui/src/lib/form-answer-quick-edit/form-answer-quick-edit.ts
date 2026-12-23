import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_PLACE_OPTIONS,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';

/** The few things about one answer that change often, without its whole form. */
@Component({
  selector: 'entity-form-answer-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './form-answer-quick-edit.html',
  styleUrl: './form-answer-quick-edit.scss',
})
export class FormAnswerQuickEdit {
  readonly formAnswer = input.required<FormAnswer>();
  /** Only what was changed. */
  readonly saved = output<Partial<FormAnswer>>();

  private readonly start = computed(() => ({
    from: this.formAnswer().from ?? '',
    place: this.formAnswer().place ?? '',
    seconds: this.formAnswer().seconds ?? null,
    note: this.formAnswer().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly FORM_ANSWER_PLACE_OPTIONS = FORM_ANSWER_PLACE_OPTIONS;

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
      from: String(draft['from']),
      place: draft['place'] as FormAnswer['place'],
      seconds: Number(draft['seconds']),
      note: String(draft['note']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
