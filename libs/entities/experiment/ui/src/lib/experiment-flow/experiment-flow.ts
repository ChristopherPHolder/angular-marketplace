import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  EXPERIMENT_STATUSES,
  Experiment,
  nextExperimentStatuses,
} from '@marketplace/entities/experiment/model';

/** Every status one experiment can have, where it is now and what may come next. */
@Component({
  selector: 'entity-experiment-flow',
  imports: [TextPipe],
  templateUrl: './experiment-flow.html',
  styleUrl: './experiment-flow.scss',
})
export class ExperimentFlow {
  readonly experiment = input.required<Experiment>();

  protected readonly looking = linkedSignal(() => this.experiment().status);
  protected readonly steps = computed(() => {
    const next = nextExperimentStatuses(this.experiment());
    return EXPERIMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.experiment().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextExperimentStatuses({
      ...this.experiment(),
      status: this.looking(),
    });
    return EXPERIMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
