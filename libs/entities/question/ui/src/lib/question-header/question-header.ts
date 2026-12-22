import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Question } from '@marketplace/entities/question/model';

import { QuestionHighlight } from '../question-highlight/question-highlight';
import { QuestionLabel } from '../question-label/question-label';
import { QuestionTitlePipe } from '../question-title-pipe';

/** The top of a page about one question. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-question-header',
  imports: [
    DatePipe,
    Icon,
    NumberPipe,
    QuestionHighlight,
    QuestionLabel,
    QuestionTitlePipe,
    TextPipe,
  ],
  templateUrl: './question-header.html',
  styleUrl: './question-header.scss',
})
export class QuestionHeader {
  readonly question = input.required<Question>();
}
