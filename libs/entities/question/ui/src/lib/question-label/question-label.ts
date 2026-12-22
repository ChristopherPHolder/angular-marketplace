import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  QUESTION_STATUSES,
  Question,
  questionOption,
} from '@marketplace/entities/question/model';

/** Where it stands, in a word and a color: waiting for an answer, answered, hidden. */
@Component({
  selector: 'entity-question-label',
  imports: [Badge, TextPipe],
  templateUrl: './question-label.html',
  styleUrl: './question-label.scss',
})
export class QuestionLabel {
  readonly question = input.required<Question>();

  protected readonly status = computed(() =>
    questionOption(QUESTION_STATUSES, this.question().status),
  );
}
