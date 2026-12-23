import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  QUESTION_STATUSES,
  Question,
  nextQuestionStatuses,
} from '@marketplace/entities/question/model';

/** Every status one question can have, where it is now and what may come next. */
@Component({
  selector: 'entity-question-flow',
  imports: [TextPipe],
  templateUrl: './question-flow.html',
  styleUrl: './question-flow.scss',
})
export class QuestionFlow {
  readonly question = input.required<Question>();

  protected readonly looking = linkedSignal(() => this.question().status);
  protected readonly steps = computed(() => {
    const next = nextQuestionStatuses(this.question());
    return QUESTION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.question().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextQuestionStatuses({
      ...this.question(),
      status: this.looking(),
    });
    return QUESTION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
