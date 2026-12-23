import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuestionTitlePipe } from '../question-title-pipe';

/** Up to four questions next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-question-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, QuestionTitlePipe, TextPipe],
  templateUrl: './question-comparison.html',
  styleUrl: './question-comparison.scss',
})
export class QuestionComparison {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.questions()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.questions().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    helpful: [...this.compared()].sort(
      (a, b) => (b.helpful ?? 0) - (a.helpful ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Question): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
}
