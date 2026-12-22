import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  FORM_ANSWER_STATUSES,
  FormAnswer,
  formAnswerOption,
} from '@marketplace/entities/form-answer/model';

/** Where it stands, in a word and a color: new, read, done, spam. */
@Component({
  selector: 'entity-form-answer-label',
  imports: [Badge, TextPipe],
  templateUrl: './form-answer-label.html',
  styleUrl: './form-answer-label.scss',
})
export class FormAnswerLabel {
  readonly formAnswer = input.required<FormAnswer>();

  protected readonly status = computed(() =>
    formAnswerOption(FORM_ANSWER_STATUSES, this.formAnswer().status),
  );
}
