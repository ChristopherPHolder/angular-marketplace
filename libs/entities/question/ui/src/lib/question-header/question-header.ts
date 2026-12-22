import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  QUESTION_STATUSES,
  Question,
  questionOption,
  questionTitle,
} from '@marketplace/entities/question/model';

import { QuestionHighlight } from '../question-highlight/question-highlight';

/** The top of a page about one question. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-question-header',
  imports: [Badge, DatePipe, Icon, NumberPipe, QuestionHighlight, TextPipe],
  templateUrl: './question-header.html',
  styleUrl: './question-header.scss',
})
export class QuestionHeader {
  readonly question = input.required<Question>();

  protected readonly title = computed(() => questionTitle(this.question()));
  protected readonly status = computed(() =>
    questionOption(QUESTION_STATUSES, this.question().status),
  );
}
