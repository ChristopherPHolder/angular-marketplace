import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  EXPERIMENT_STATUSES,
  Experiment,
  experimentOption,
} from '@marketplace/entities/experiment/model';

/** Where it stands, in a word and a color: draft, running, paused, finished. */
@Component({
  selector: 'entity-experiment-label',
  imports: [Badge, TextPipe],
  templateUrl: './experiment-label.html',
  styleUrl: './experiment-label.scss',
})
export class ExperimentLabel {
  readonly experiment = input.required<Experiment>();

  protected readonly status = computed(() =>
    experimentOption(EXPERIMENT_STATUSES, this.experiment().status),
  );
}
