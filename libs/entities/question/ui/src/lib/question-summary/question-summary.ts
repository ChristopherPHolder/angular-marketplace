import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Question } from '@marketplace/entities/question/model';

import { QuestionLabel } from '../question-label/question-label';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-question-summary',
  imports: [DatePipe, NumberPipe, QuestionLabel, TextPipe],
  templateUrl: './question-summary.html',
  styleUrl: './question-summary.scss',
})
export class QuestionSummary {
  readonly question = input.required<Question>();
}
