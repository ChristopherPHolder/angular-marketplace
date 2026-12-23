import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Training } from '@marketplace/entities/training/model';

import { TrainingDetailPanel } from '../training-detail-panel/training-detail-panel';
import { TrainingPrintSheet } from '../training-print-sheet/training-print-sheet';
import { TrainingQuickEdit } from '../training-quick-edit/training-quick-edit';
import { TrainingActivity } from '../training-activity/training-activity';
import { TrainingFlow } from '../training-flow/training-flow';

/** More ways to look at one training. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-training-inspector',
  imports: [
    TextPipe,
    TrainingActivity,
    TrainingDetailPanel,
    TrainingFlow,
    TrainingPrintSheet,
    TrainingQuickEdit,
  ],
  templateUrl: './training-inspector.html',
  styleUrl: './training-inspector.scss',
})
export class TrainingInspector {
  readonly training = input.required<Training>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Training>>();

  protected readonly way = signal('');
}
