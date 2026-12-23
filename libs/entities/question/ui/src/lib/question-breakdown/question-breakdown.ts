import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  QUESTION_STATUSES,
  Question,
} from '@marketplace/entities/question/model';

/** How many questions there are of each kind and what they add up to. */
@Component({
  selector: 'entity-question-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './question-breakdown.html',
  styleUrl: './question-breakdown.scss',
})
export class QuestionBreakdown {
  readonly questions = input.required<readonly Question[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      QUESTION_STATUSES;
    const all = this.questions();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.helpful ?? 0), 0),
      };
    });
  });
}
