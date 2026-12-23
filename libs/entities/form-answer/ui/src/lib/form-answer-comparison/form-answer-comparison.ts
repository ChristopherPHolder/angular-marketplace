import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_PLACE_OPTIONS,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** Up to four answers next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-form-answer-comparison',
  imports: [DatePipe, FormAnswerTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './form-answer-comparison.html',
  styleUrl: './form-answer-comparison.scss',
})
export class FormAnswerComparison {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.formAnswers()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.formAnswers().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    seconds: [...this.compared()].sort(
      (a, b) => (b.seconds ?? 0) - (a.seconds ?? 0),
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

  protected differs(field: keyof FormAnswer): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_ANSWER_PLACE_OPTIONS = FORM_ANSWER_PLACE_OPTIONS;
}
