import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_PLACE_OPTIONS,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';

import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** All answers as one table for paper, with sums below. */
@Component({
  selector: 'entity-form-answer-list-sheet',
  imports: [DatePipe, FormAnswerTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-answer-list-sheet.html',
  styleUrl: './form-answer-list-sheet.scss',
})
export class FormAnswerListSheet {
  readonly formAnswers = input.required<readonly FormAnswer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.formAnswers();
    return {
      seconds: all.reduce((total, one) => total + (one.seconds ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_ANSWER_PLACE_OPTIONS = FORM_ANSWER_PLACE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
