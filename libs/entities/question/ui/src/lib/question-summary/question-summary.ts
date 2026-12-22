import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  QUESTION_STATUSES,
  Question,
  questionOption,
} from '@marketplace/entities/question/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-question-summary',
  imports: [Badge, DatePipe, NumberPipe, TextPipe],
  templateUrl: './question-summary.html',
  styleUrl: './question-summary.scss',
})
export class QuestionSummary {
  readonly question = input.required<Question>();

  protected readonly status = computed(() =>
    questionOption(QUESTION_STATUSES, this.question().status),
  );
}
