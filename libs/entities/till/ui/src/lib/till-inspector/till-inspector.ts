import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Till } from '@marketplace/entities/till/model';

import { TillDetailPanel } from '../till-detail-panel/till-detail-panel';
import { TillPrintSheet } from '../till-print-sheet/till-print-sheet';
import { TillQuickEdit } from '../till-quick-edit/till-quick-edit';
import { TillActivity } from '../till-activity/till-activity';
import { TillFlow } from '../till-flow/till-flow';

/** More ways to look at one till. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-till-inspector',
  imports: [
    TextPipe,
    TillActivity,
    TillDetailPanel,
    TillFlow,
    TillPrintSheet,
    TillQuickEdit,
  ],
  templateUrl: './till-inspector.html',
  styleUrl: './till-inspector.scss',
})
export class TillInspector {
  readonly till = input.required<Till>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Till>>();

  protected readonly way = signal('');
}
