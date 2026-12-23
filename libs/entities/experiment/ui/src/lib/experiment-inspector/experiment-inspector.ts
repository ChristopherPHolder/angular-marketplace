import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Experiment } from '@marketplace/entities/experiment/model';

import { ExperimentDetailPanel } from '../experiment-detail-panel/experiment-detail-panel';
import { ExperimentPrintSheet } from '../experiment-print-sheet/experiment-print-sheet';
import { ExperimentQuickEdit } from '../experiment-quick-edit/experiment-quick-edit';
import { ExperimentActivity } from '../experiment-activity/experiment-activity';
import { ExperimentFlow } from '../experiment-flow/experiment-flow';

/** More ways to look at one experiment. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-experiment-inspector',
  imports: [
    ExperimentActivity,
    ExperimentDetailPanel,
    ExperimentFlow,
    ExperimentPrintSheet,
    ExperimentQuickEdit,
    TextPipe,
  ],
  templateUrl: './experiment-inspector.html',
  styleUrl: './experiment-inspector.scss',
})
export class ExperimentInspector {
  readonly experiment = input.required<Experiment>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Experiment>>();

  protected readonly way = signal('');
}
