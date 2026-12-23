import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Review } from '@marketplace/entities/review/model';

/** The few things about one review that change often, without its whole form. */
@Component({
  selector: 'entity-review-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './review-quick-edit.html',
  styleUrl: './review-quick-edit.scss',
})
export class ReviewQuickEdit {
  readonly review = input.required<Review>();
  /** Only what was changed. */
  readonly saved = output<Partial<Review>>();

  private readonly start = computed(() => ({
    title: this.review().title ?? '',
    text: this.review().text ?? '',
    answer: this.review().answer ?? '',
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
      title: String(draft['title']),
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
