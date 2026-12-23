import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Repair } from '@marketplace/entities/repair/model';

import { RepairDetailPanel } from '../repair-detail-panel/repair-detail-panel';
import { RepairPrintSheet } from '../repair-print-sheet/repair-print-sheet';
import { RepairQuickEdit } from '../repair-quick-edit/repair-quick-edit';
import { RepairActivity } from '../repair-activity/repair-activity';
import { RepairFlow } from '../repair-flow/repair-flow';

/** More ways to look at one repair. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-repair-inspector',
  imports: [
    RepairActivity,
    RepairDetailPanel,
    RepairFlow,
    RepairPrintSheet,
    RepairQuickEdit,
    TextPipe,
  ],
  templateUrl: './repair-inspector.html',
  styleUrl: './repair-inspector.scss',
})
export class RepairInspector {
  readonly repair = input.required<Repair>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Repair>>();

  protected readonly way = signal('');
}
