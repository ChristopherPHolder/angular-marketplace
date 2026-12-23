import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Consignment } from '@marketplace/entities/consignment/model';

import { ConsignmentDetailPanel } from '../consignment-detail-panel/consignment-detail-panel';
import { ConsignmentPrintSheet } from '../consignment-print-sheet/consignment-print-sheet';
import { ConsignmentQuickEdit } from '../consignment-quick-edit/consignment-quick-edit';
import { ConsignmentActivity } from '../consignment-activity/consignment-activity';
import { ConsignmentFlow } from '../consignment-flow/consignment-flow';

/** More ways to look at one consignment. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-consignment-inspector',
  imports: [
    ConsignmentActivity,
    ConsignmentDetailPanel,
    ConsignmentFlow,
    ConsignmentPrintSheet,
    ConsignmentQuickEdit,
    TextPipe,
  ],
  templateUrl: './consignment-inspector.html',
  styleUrl: './consignment-inspector.scss',
})
export class ConsignmentInspector {
  readonly consignment = input.required<Consignment>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Consignment>>();

  protected readonly way = signal('');
}
