import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Shift } from '@marketplace/entities/shift/model';

import { ShiftDetailPanel } from '../shift-detail-panel/shift-detail-panel';
import { ShiftPrintSheet } from '../shift-print-sheet/shift-print-sheet';
import { ShiftQuickEdit } from '../shift-quick-edit/shift-quick-edit';
import { ShiftActivity } from '../shift-activity/shift-activity';
import { ShiftFlow } from '../shift-flow/shift-flow';

/** More ways to look at one shift. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-shift-inspector',
  imports: [
    ShiftActivity,
    ShiftDetailPanel,
    ShiftFlow,
    ShiftPrintSheet,
    ShiftQuickEdit,
    TextPipe,
  ],
  templateUrl: './shift-inspector.html',
  styleUrl: './shift-inspector.scss',
})
export class ShiftInspector {
  readonly shift = input.required<Shift>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Shift>>();

  protected readonly way = signal('');
}
