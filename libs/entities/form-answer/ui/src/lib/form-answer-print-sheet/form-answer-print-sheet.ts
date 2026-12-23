import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_PLACE_OPTIONS,
  FormAnswer,
} from '@marketplace/entities/form-answer/model';

import { FormAnswerLabel } from '../form-answer-label/form-answer-label';
import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** One answer on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-form-answer-print-sheet',
  imports: [
    DatePipe,
    FormAnswerLabel,
    FormAnswerTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './form-answer-print-sheet.html',
  styleUrl: './form-answer-print-sheet.scss',
})
export class FormAnswerPrintSheet {
  readonly formAnswer = input.required<FormAnswer>();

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
