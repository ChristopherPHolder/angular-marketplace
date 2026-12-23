import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  FORM_STATUSES,
  Form,
  nextFormStatuses,
} from '@marketplace/entities/form/model';

/** Every status one form can have, where it is now and what may come next. */
@Component({
  selector: 'entity-form-flow',
  imports: [TextPipe],
  templateUrl: './form-flow.html',
  styleUrl: './form-flow.scss',
})
export class FormFlow {
  readonly form = input.required<Form>();

  protected readonly looking = linkedSignal(() => this.form().status);
  protected readonly steps = computed(() => {
    const next = nextFormStatuses(this.form());
    return FORM_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.form().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextFormStatuses({ ...this.form(), status: this.looking() });
    return FORM_STATUSES.filter(({ value }) => next.includes(value));
  });
}
