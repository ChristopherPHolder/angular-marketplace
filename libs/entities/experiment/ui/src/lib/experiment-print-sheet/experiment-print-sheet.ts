import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

import { ExperimentLabel } from '../experiment-label/experiment-label';
import { ExperimentTitlePipe } from '../experiment-title-pipe';

/** One experiment on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-experiment-print-sheet',
  imports: [
    DatePipe,
    ExperimentLabel,
    ExperimentTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './experiment-print-sheet.html',
  styleUrl: './experiment-print-sheet.scss',
})
export class ExperimentPrintSheet {
  readonly experiment = input.required<Experiment>();

  protected print(): void {
    globalThis.print?.();
  }
}
