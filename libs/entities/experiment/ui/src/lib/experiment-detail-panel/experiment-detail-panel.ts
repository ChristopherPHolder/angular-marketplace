import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** Everything about one experiment beside a list, in groups that fold. */
@Component({
  selector: 'entity-experiment-detail-panel',
  imports: [DatePipe, ExperimentTitlePipe, NumberPipe, TextPipe],
  templateUrl: './experiment-detail-panel.html',
  styleUrl: './experiment-detail-panel.scss',
})
export class ExperimentDetailPanel {
  readonly experiment = input.required<Experiment>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.experiment().id);
    this.copied.set(true);
  }
}
