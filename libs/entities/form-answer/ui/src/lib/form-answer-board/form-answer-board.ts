import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_PLACE_OPTIONS,
  FORM_ANSWER_STATUSES,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** Answers in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-form-answer-board',
  imports: [DatePipe, FormAnswerTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './form-answer-board.html',
  styleUrl: './form-answer-board.scss',
})
export class FormAnswerBoard {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    FORM_ANSWER_STATUSES.map((status) => {
      const all = this.formAnswers().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.seconds ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_ANSWER_PLACE_OPTIONS = FORM_ANSWER_PLACE_OPTIONS;
}
