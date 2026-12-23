import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  TRAINING_STATUSES,
  Training,
  nextTrainingStatuses,
} from '@marketplace/entities/training/model';

/** Every status one training can have, where it is now and what may come next. */
@Component({
  selector: 'entity-training-flow',
  imports: [TextPipe],
  templateUrl: './training-flow.html',
  styleUrl: './training-flow.scss',
})
export class TrainingFlow {
  readonly training = input.required<Training>();

  protected readonly looking = linkedSignal(() => this.training().status);
  protected readonly steps = computed(() => {
    const next = nextTrainingStatuses(this.training());
    return TRAINING_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.training().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextTrainingStatuses({
      ...this.training(),
      status: this.looking(),
    });
    return TRAINING_STATUSES.filter(({ value }) => next.includes(value));
  });
}
