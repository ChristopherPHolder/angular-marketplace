import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Requisition } from '@marketplace/entities/requisition/model';

import { RequisitionDetailPanel } from '../requisition-detail-panel/requisition-detail-panel';
import { RequisitionPrintSheet } from '../requisition-print-sheet/requisition-print-sheet';
import { RequisitionQuickEdit } from '../requisition-quick-edit/requisition-quick-edit';
import { RequisitionActivity } from '../requisition-activity/requisition-activity';
import { RequisitionFlow } from '../requisition-flow/requisition-flow';

/** More ways to look at one requisition. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-requisition-inspector',
  imports: [
    RequisitionActivity,
    RequisitionDetailPanel,
    RequisitionFlow,
    RequisitionPrintSheet,
    RequisitionQuickEdit,
    TextPipe,
  ],
  templateUrl: './requisition-inspector.html',
  styleUrl: './requisition-inspector.scss',
})
export class RequisitionInspector {
  readonly requisition = input.required<Requisition>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Requisition>>();

  protected readonly way = signal('');
}
