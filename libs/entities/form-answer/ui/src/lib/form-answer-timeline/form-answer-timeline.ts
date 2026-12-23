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

/** Answers in the order of sent, month by month. */
@Component({
  selector: 'entity-form-answer-timeline',
  imports: [DatePipe, FormAnswerTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './form-answer-timeline.html',
  styleUrl: './form-answer-timeline.scss',
})
export class FormAnswerTimeline {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.formAnswers()
      .filter((one) => one.sentAt)
      .sort((a, b) => (a.sentAt ?? '').localeCompare(b.sentAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, FormAnswer[]>();
    for (const one of dated) {
      const month = (one.sentAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_ANSWER_PLACE_OPTIONS = FORM_ANSWER_PLACE_OPTIONS;
}
