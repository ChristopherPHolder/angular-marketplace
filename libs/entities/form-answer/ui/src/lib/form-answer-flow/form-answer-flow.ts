import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  FORM_ANSWER_STATUSES,
  FormAnswer,
  nextFormAnswerStatuses,
} from '@marketplace/entities/form-answer/model';

/** Every status one answer can have, where it is now and what may come next. */
@Component({
  selector: 'entity-form-answer-flow',
  imports: [TextPipe],
  templateUrl: './form-answer-flow.html',
  styleUrl: './form-answer-flow.scss',
})
export class FormAnswerFlow {
  readonly formAnswer = input.required<FormAnswer>();

  protected readonly looking = linkedSignal(() => this.formAnswer().status);
  protected readonly steps = computed(() => {
    const next = nextFormAnswerStatuses(this.formAnswer());
    return FORM_ANSWER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.formAnswer().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextFormAnswerStatuses({
      ...this.formAnswer(),
      status: this.looking(),
    });
    return FORM_ANSWER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
