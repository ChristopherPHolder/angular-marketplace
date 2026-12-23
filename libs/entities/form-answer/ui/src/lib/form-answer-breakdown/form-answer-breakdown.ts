import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_PLACE_OPTIONS,
  FORM_ANSWER_STATUSES,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';

/** How many answers there are of each kind and what they add up to. */
@Component({
  selector: 'entity-form-answer-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './form-answer-breakdown.html',
  styleUrl: './form-answer-breakdown.scss',
})
export class FormAnswerBreakdown {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'place'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? FORM_ANSWER_STATUSES : FORM_ANSWER_PLACE_OPTIONS;
    const all = this.formAnswers();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.seconds ?? 0), 0),
      };
    });
  });
}
