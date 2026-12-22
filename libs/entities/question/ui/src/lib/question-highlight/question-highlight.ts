import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Question } from '@marketplace/entities/question/model';

/** What people look for in a question. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-question-highlight',
  imports: [Icon, TextPipe],
  templateUrl: './question-highlight.html',
  styleUrl: './question-highlight.scss',
})
export class QuestionHighlight {
  readonly question = input.required<Question>();
}
