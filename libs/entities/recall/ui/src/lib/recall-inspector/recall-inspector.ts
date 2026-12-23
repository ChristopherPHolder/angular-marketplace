import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Recall } from '@marketplace/entities/recall/model';

import { RecallDetailPanel } from '../recall-detail-panel/recall-detail-panel';
import { RecallPrintSheet } from '../recall-print-sheet/recall-print-sheet';
import { RecallQuickEdit } from '../recall-quick-edit/recall-quick-edit';
import { RecallActivity } from '../recall-activity/recall-activity';
import { RecallFlow } from '../recall-flow/recall-flow';

/** More ways to look at one recall. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-recall-inspector',
  imports: [
    RecallActivity,
    RecallDetailPanel,
    RecallFlow,
    RecallPrintSheet,
    RecallQuickEdit,
    TextPipe,
  ],
  templateUrl: './recall-inspector.html',
  styleUrl: './recall-inspector.scss',
})
export class RecallInspector {
  readonly recall = input.required<Recall>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Recall>>();

  protected readonly way = signal('');
}
