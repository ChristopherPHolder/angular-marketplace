import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CASE_PRIORITY_OPTIONS,
  CASE_TOPIC_OPTIONS,
  Case,
} from '@marketplace/entities/case/model';

/** The few things about one case that change often, without its whole form. */
@Component({
  selector: 'entity-case-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './case-quick-edit.html',
  styleUrl: './case-quick-edit.scss',
})
export class CaseQuickEdit {
  readonly case = input.required<Case>();
  /** Only what was changed. */
  readonly saved = output<Partial<Case>>();

  private readonly start = computed(() => ({
    subject: this.case().subject ?? '',
    text: this.case().text ?? '',
    topic: this.case().topic ?? '',
    priority: this.case().priority ?? '',
    answerBy: (this.case().answerBy ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CASE_TOPIC_OPTIONS = CASE_TOPIC_OPTIONS;
  protected readonly CASE_PRIORITY_OPTIONS = CASE_PRIORITY_OPTIONS;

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
      subject: String(draft['subject']),
      text: String(draft['text']),
      topic: draft['topic'] as Case['topic'],
      priority: draft['priority'] as Case['priority'],
      answerBy: String(draft['answerBy']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
