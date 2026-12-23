import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Progress } from '@marketplace/design-system/progress';
import { Experiment } from '@marketplace/entities/experiment/model';

/** What people look for in an experiment. Every larger view has it in it. */
@Component({
  selector: 'entity-experiment-highlight',
  imports: [Progress, TextPipe],
  templateUrl: './experiment-highlight.html',
  styleUrl: './experiment-highlight.scss',
})
export class ExperimentHighlight {
  readonly experiment = input.required<Experiment>();
}
