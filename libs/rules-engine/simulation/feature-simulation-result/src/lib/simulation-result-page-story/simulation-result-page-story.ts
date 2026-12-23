import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  EXPERIMENT_STATUSES,
  Experiment,
  ExperimentStatus,
} from '@marketplace/entities/experiment/model';

const WAY: readonly ExperimentStatus[] = ['draft', 'running', 'finished'];

/** What there is to know about this experiment. */
@Component({
  selector: 'rules-engine-simulation-result-page-story',
  imports: [StatusWay, TextPipe],
  template: `<core-status-way
      [status]="experiment().status"
      [statuses]="statuses"
      [way]="way"
    />
    <section>
      <h2>{{ 'What we expect' | text }}</h2>
      <p>{{ experiment().hypothesis }}</p>
    </section> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SimulationResultPageStory {
  readonly experiment = input.required<Experiment>();

  protected readonly statuses = EXPERIMENT_STATUSES;
  protected readonly way = WAY;
}
