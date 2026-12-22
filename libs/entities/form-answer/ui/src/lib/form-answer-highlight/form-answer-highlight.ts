import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { FormAnswer } from '@marketplace/entities/form-answer/model';

/** What people look for in an answer. Every larger view has it in it. */
@Component({
  selector: 'entity-form-answer-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './form-answer-highlight.html',
  styleUrl: './form-answer-highlight.scss',
})
export class FormAnswerHighlight {
  readonly formAnswer = input.required<FormAnswer>();
}
