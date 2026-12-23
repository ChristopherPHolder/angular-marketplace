import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';

/** The few things about one training that change often, without its whole form. */
@Component({
  selector: 'entity-training-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './training-quick-edit.html',
  styleUrl: './training-quick-edit.scss',
})
export class TrainingQuickEdit {
  readonly training = input.required<Training>();
  /** Only what was changed. */
  readonly saved = output<Partial<Training>>();

  private readonly start = computed(() => ({
    title: this.training().title ?? '',
    topic: this.training().topic ?? '',
    trainer: this.training().trainer ?? '',
    hours: this.training().hours ?? null,
    required: this.training().required ?? false,
    dueAt: (this.training().dueAt ?? '').slice(0, 10),
    passedAt: (this.training().passedAt ?? '').slice(0, 10),
    validMonths: this.training().validMonths ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly TRAINING_TOPIC_OPTIONS = TRAINING_TOPIC_OPTIONS;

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
      title: String(draft['title']),
      topic: draft['topic'] as Training['topic'],
      trainer: String(draft['trainer']),
      hours: Number(draft['hours']),
      required: Boolean(draft['required']),
      dueAt: String(draft['dueAt']),
      passedAt: String(draft['passedAt']),
      validMonths: Number(draft['validMonths']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
