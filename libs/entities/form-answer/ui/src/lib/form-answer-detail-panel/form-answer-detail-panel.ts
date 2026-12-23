import { Component, input, signal } from '@angular/core';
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

/** Everything about one answer beside a list, in groups that fold. */
@Component({
  selector: 'entity-form-answer-detail-panel',
  imports: [DatePipe, FormAnswerTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-answer-detail-panel.html',
  styleUrl: './form-answer-detail-panel.scss',
})
export class FormAnswerDetailPanel {
  readonly formAnswer = input.required<FormAnswer>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_ANSWER_PLACE_OPTIONS = FORM_ANSWER_PLACE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.formAnswer().id);
    this.copied.set(true);
  }
}
